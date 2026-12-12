const fs = require('fs');

const path = 'frontend/app/[restaurantSlug]/(user)/_json.ts';
let content = fs.readFileSync(path, 'utf8');

const sides = ['Top', 'Right', 'Bottom', 'Left'];
const borderProps = ['borderWidth', 'borderStyle', 'borderColor'];

// Find all CSS blocks and process border properties within them
const lines = content.split('\n');

function findBlockEnd(startIdx) {
  let depth = 0;
  let started = false;
  for (let i = startIdx; i < lines.length; i++) {
    const opens = (lines[i].match(/\{/g) || []).length;
    const closes = (lines[i].match(/\}/g) || []).length;
    if (opens > 0 && !started) { started = true; depth += opens - closes; continue; }
    if (started) {
      depth += opens - closes;
      if (depth === 0) return i;
    }
  }
  return lines.length - 1;
}

function parseBorderProp(line, prop) {
  for (const side of sides) {
    const regex = new RegExp(`^(\\s*)${prop}${side}:\\s*('([^']*)'|"([^"]*)"|([^,}]+)),?\\s*$`);
    const m = line.match(regex);
    if (m) return { side, indent: m[1], value: m[3] || m[4] || m[5] };
  }
  return null;
}

const result = [];
let i = 0;

while (i < lines.length) {
  const line = lines[i];

  // Start of a CSS block
  if (/css:\s*\{/.test(line)) {
    const blockEnd = findBlockEnd(i);
    const block = lines.slice(i, blockEnd + 1);

    // Find border per-side properties in this block
    const borderInfo = {}; // index within block -> {prop, side, value, indent}
    block.forEach((bl, bi) => {
      for (const prop of borderProps) {
        const p = parseBorderProp(bl, prop);
        if (p) { borderInfo[bi] = { prop, ...p }; break; }
      }
    });

    // Group by prop
    const byProp = {};
    Object.entries(borderInfo).forEach(([bi, info]) => {
      if (!byProp[info.prop]) byProp[info.prop] = {};
      byProp[info.prop][info.side] = { ...info, bi: parseInt(bi) };
    });

    // Determine merged groups
    const merged = {}; // bi -> replacement line (only for first side of merged group)
    const skip = new Set(); // bi -> skip (other sides of merged group)

    for (const prop of borderProps) {
      if (!byProp[prop]) continue;
      const presentSides = sides.filter(s => byProp[prop][s]);
      if (presentSides.length === 4) {
        const vals = presentSides.map(s => byProp[prop][s].value);
        if (vals.every(v => v === vals[0])) {
          const first = byProp[prop][presentSides[0]];
          merged[first.bi] = `${first.indent}${prop}: '${first.value}',`;
          presentSides.forEach(s => skip.add(byProp[prop][s].bi));
        }
      }
    }

    // Output block lines
    block.forEach((bl, bi) => {
      if (merged[bi]) {
        result.push(merged[bi]);
      } else if (!skip.has(bi) && borderInfo[bi]) {
        // Not merged, not skipped - keep per-side line
        result.push(bl);
      } else if (!borderInfo[bi]) {
        result.push(bl);
      }
      // If borderInfo[bi] exists but not in merged and not in skip, it's kept above
      // If in skip, we skip it
    });

    i = blockEnd + 1;
    continue;
  }

  result.push(line);
  i++;
}

fs.writeFileSync(path, result.join('\n'), 'utf8');
console.log('Done.');
