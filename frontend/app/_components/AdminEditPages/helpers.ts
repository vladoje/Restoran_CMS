export interface SidebarCSSState {
  font: string;
  size: string;
  isCheckedBold: boolean;
  isCheckedItalic: boolean;
  textColor: string;
  backgroundColor: string;
  // borderWidth: string;
  borderTopWidth: string;
  borderRightWidth: string;
  borderBottomWidth: string;
  borderLeftWidth: string;
  borderStyle: string;
  borderRadius: string;
  borderColor: string;
  marginTop: string;
  marginRight: string;
  marginBottom: string;
  marginLeft: string;
  paddingTop: string;
  paddingRight: string;
  paddingBottom: string;
  paddingLeft: string;
  shadowEnabled: boolean;
  shadowX: string;
  shadowY: string;
  shadowBlur: string;
  shadowSpread: string;
  shadowColor: string;
  poravnanje: string;
}

export const defaultShadow = {
  shadowEnabled: false,
  shadowX: '0px',
  shadowY: '0px',
  shadowBlur: '5px',
  shadowSpread: '0px',
  shadowColor: '#000000',
};

export const defaultStyleState = {
  font: 'Roboto',
  size: '12px',
  text: '',
  textColor: '#000000',
  backgroundColor: '#ffffff',
  borderTopWidth: '0px',
  borderRightWidth: '0px',
  borderBottomWidth: '0px',
  borderLeftWidth: '0px',
  borderStyle: 'solid',
  borderRadius: '0px',
  borderColor: '#000000',
  marginTop: '0px',
  marginRight: '0px',
  marginBottom: '0px',
  marginLeft: '0px',
  paddingTop: '0px',
  paddingRight: '0px',
  paddingBottom: '0px',
  paddingLeft: '0px',
  ...defaultShadow,
  poravnanje: 'left',
};

/**
 * Pretvara CSS vrijednost box-shadow-a u pojedinačne vrijednosti
 * koje koristi Shadow kontrola u sidebaru.
 */
export function getBoxShadow(boxShadow?: string) {
  if (!boxShadow || boxShadow === 'none') {
    return { ...defaultShadow };
  }

  const arr = boxShadow.split(' ');

  return {
    shadowEnabled: true,
    shadowX: arr[0] || defaultShadow.shadowX,
    shadowY: arr[1] || defaultShadow.shadowY,
    shadowBlur: arr[2] || defaultShadow.shadowBlur,
    shadowSpread: arr[3] || defaultShadow.shadowSpread,
    shadowColor: arr.slice(4).join(' ') || defaultShadow.shadowColor,
  };
}

function getShadow({
  shadowEnabled,
  shadowX,
  shadowY,
  shadowBlur,
  shadowSpread,
  shadowColor,
}: SidebarCSSState) {
  if (!shadowEnabled) return 'none';

  return `${shadowX} ${shadowY} ${shadowBlur} ${shadowSpread} ${shadowColor}`;
}

export function getPoravnanje(poravnanje?: string) {
  if (poravnanje === 'left' || poravnanje === 'right' || poravnanje === 'center') {
    return poravnanje;
  }

  return undefined;
}

/**
 * Pravi CSS objekat od trenutnog state-a sidebar-a.
 * Upisuju se samo polja koja je korisnik stvarno promijenio (`dirty`).
 */
export function stateToCSSObject(
  state: SidebarCSSState,
  dirty: Set<string>,
): Record<string, string> {
  const css: Record<string, string> = {};

  if (dirty.has('font')) css.fontFamily = state.font;
  if (dirty.has('size')) css.fontSize = state.size;
  if (dirty.has('isCheckedBold')) css.fontWeight = state.isCheckedBold ? 'bold' : 'normal';
  if (dirty.has('isCheckedItalic')) css.fontStyle = state.isCheckedItalic ? 'italic' : 'normal';
  if (dirty.has('textColor')) css.color = state.textColor;
  if (dirty.has('backgroundColor')) css.backgroundColor = state.backgroundColor;
  // if (dirty.has('borderWidth')) css.borderWidth = state.borderWidth;
  if (dirty.has('borderTopWidth')) css.borderTopWidth = state.borderTopWidth;
  if (dirty.has('borderRightWidth')) css.borderRightWidth = state.borderRightWidth;
  if (dirty.has('borderBottomWidth')) css.borderBottomWidth = state.borderBottomWidth;
  if (dirty.has('borderLeftWidth')) css.borderLeftWidth = state.borderLeftWidth;
  if (dirty.has('borderStyle')) css.borderStyle = state.borderStyle;
  if (dirty.has('borderRadius')) css.borderRadius = state.borderRadius;
  if (dirty.has('borderColor')) css.borderColor = state.borderColor;
  if (dirty.has('marginTop')) css.marginTop = state.marginTop;
  if (dirty.has('marginRight')) css.marginRight = state.marginRight;
  if (dirty.has('marginBottom')) css.marginBottom = state.marginBottom;
  if (dirty.has('marginLeft')) css.marginLeft = state.marginLeft;
  if (dirty.has('paddingTop')) css.paddingTop = state.paddingTop;
  if (dirty.has('paddingRight')) css.paddingRight = state.paddingRight;
  if (dirty.has('paddingBottom')) css.paddingBottom = state.paddingBottom;
  if (dirty.has('paddingLeft')) css.paddingLeft = state.paddingLeft;
  if (dirty.has('poravnanje')) css.textAlign = state.poravnanje;

  if (
    dirty.has('shadowEnabled') ||
    dirty.has('shadowX') ||
    dirty.has('shadowY') ||
    dirty.has('shadowBlur') ||
    dirty.has('shadowSpread') ||
    dirty.has('shadowColor')
  ) {
    css.boxShadow = getShadow(state);
  }

  return css;
}
