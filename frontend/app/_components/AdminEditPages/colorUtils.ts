import { parseColor } from '@heroui/react';

const cssVariableColors: Record<string, string> = {
  '--restaurant-bg': '#f8f5f0',
  '--restaurant-bg-muted': '#f0e9df',
  '--restaurant-surface': '#fffdf9',
  '--restaurant-text': '#2d211b',
  '--restaurant-text-muted': '#716155',
  '--restaurant-accent': '#7b2937',
  '--restaurant-accent-hover': '#63202c',
  '--restaurant-accent-soft': '#f2e5e5',
  '--restaurant-accent-contrast': '#fffaf5',
  '--restaurant-secondary': '#a47c48',
  '--restaurant-border': '#e2d7ca',
  '--restaurant-footer': '#30231f',
  '--restaurant-footer-text': '#f8f2e9',
  '--status-success-50': '#f3f5ef',
  '--status-success-100': '#e8ecdf',
  '--status-success-200': '#d2dac2',
  '--status-success-300': '#b8c59d',
  '--status-success-400': '#95a574',
  '--status-success-500': '#73864f',
  '--status-success-600': '#5a6d3e',
  '--status-success-700': '#485633',
  '--status-success-800': '#39442a',
  '--status-success-900': '#2b3421',
  '--status-success-950': '#1d2418',
  '--status-danger-50': '#f8eeee',
  '--status-danger-100': '#f2e1e2',
  '--status-danger-200': '#e6c6c9',
  '--status-danger-300': '#d7a4aa',
  '--status-danger-400': '#c27e88',
  '--status-danger-500': '#a95864',
  '--status-danger-600': '#7b2937',
  '--status-danger-700': '#63202c',
  '--status-danger-800': '#4f1d27',
  '--status-danger-900': '#401820',
  '--status-danger-950': '#321218',
};

export function parseStoredColor(value: string) {
  const colorMix = value
    .trim()
    .match(/^color-mix\(in srgb,\s*var\(\s*(--[\w-]+)\s*\)\s*([\d.]+)%\s*,\s*transparent\)$/i);
  const variable = value.trim().match(/^var\(\s*(--[\w-]+)\s*\)$/i);
  let normalizedValue = value;

  if (colorMix) {
    const hex = cssVariableColors[colorMix[1]];
    if (hex) {
      const channels = hex.match(/[\da-f]{2}/gi);
      if (channels?.length === 3) {
        const [red, green, blue] = channels.map((channel) =>
          Number.parseInt(channel, 16),
        );
        normalizedValue = `rgba(${red}, ${green}, ${blue}, ${Number(colorMix[2]) / 100})`;
      }
    }
  } else if (variable) {
    normalizedValue = cssVariableColors[variable[1]] ?? value;
  }

  return parseColor(normalizedValue);
}

export function getShadowColorAndOffsets(boxShadow?: string) {
  if (!boxShadow || boxShadow === 'none') {
    return {
      shadowEnabled: false,
      shadowX: '0px',
      shadowY: '0px',
      shadowBlur: '5px',
      shadowSpread: '0px',
      shadowColor: '#2d211b',
    };
  }

  const colorPattern =
    /color-mix\(in srgb,\s*var\(\s*--[\w-]+\s*\)\s*[\d.]+%\s*,\s*transparent\)|#[\da-f]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)|var\(\s*--[\w-]+\s*\)|\b(?:transparent|black|white)\b/i;
  const colorMatch = colorPattern.exec(boxShadow);
  const offsets = boxShadow
    .slice(0, colorMatch?.index ?? boxShadow.length)
    .trim()
    .split(/\s+/)
    .filter((part) => part && part !== 'inset');

  return {
    shadowEnabled: true,
    shadowX: offsets[0] || '0px',
    shadowY: offsets[1] || '0px',
    shadowBlur: offsets[2] || '5px',
    shadowSpread: offsets[3] || '0px',
    shadowColor: colorMatch?.[0] || '#2d211b',
  };
}
