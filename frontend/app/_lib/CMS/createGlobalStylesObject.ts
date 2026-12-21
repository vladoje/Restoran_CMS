import { Sajt } from "../Interfaces";

export function getGlobalColorValue(color: string) {
  if (color === "inherit" || color === "transparent") return color;
  if (color === "current") return "currentColor";
  if (color === "white" || color === "black") {
    return `var(--color-${color})`;
  }

  const match = color.match(/^([a-z]+)(?:-(\d{2,3}))?(?:\/(\d{1,3}))?$/);
  if (!match) return color;

  const [, colorName, shade = "500", opacity] = match;
  const cssColor = `var(--color-${colorName}-${shade})`;

  return opacity
    ? `color-mix(in srgb, ${cssColor} ${opacity}%, transparent)`
    : cssColor;
}

function createGlobalStylesObject(sajt: Sajt) {
  // console.log("createGlobalStylesObject", sajt);
  return {
    bg: sajt?.backgroundColor === "white" ? "stone-50" : sajt.backgroundColor,
    primary:
      sajt?.primaryColor === "blue-500" ? "rose-600" : sajt.primaryColor,
    secondary:
      sajt?.secondaryColor === "pink-500" ? "stone-200" : sajt.secondaryColor,
    surface:
      sajt?.surfaceColor === "gray-100" ? "stone-100" : sajt?.surfaceColor,
    text: sajt?.textColor === "gray-600" ? "stone-800" : sajt.textColor,
  };
}

export default createGlobalStylesObject;
