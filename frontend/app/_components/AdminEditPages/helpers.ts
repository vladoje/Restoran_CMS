export interface MyCSSProps {
  font: string;
  size: string;
  isCheckedBold: boolean;
  isCheckedItalic: boolean;
  textColor: string;
  backgroundColor: string;
  borderWidth: string;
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

function getShadow(
  shadowEnabled: boolean,
  shadowX: string,
  shadowY: string,
  shadowBlur: string,
  shadowSpread: string,
  shadowColor: string,
) {
  if (!shadowEnabled) {
    return { boxShadow: 'none' };
  }

  return {
    boxShadow: `${shadowX} ${shadowY} ${shadowBlur} ${shadowSpread} ${shadowColor}`,
  };
}

export function getPoravnanje(poravnanje: string) {
  if (poravnanje === 'left' || poravnanje === 'right' || poravnanje === 'center') {
    return poravnanje;
  }

  return 'center';
}

/**
 * Pravi CSS objekat od trenutnog state-a sidebar-a.
 */
export function stateToCSSObject({
  font,
  size,
  isCheckedBold,
  isCheckedItalic,
  textColor,
  backgroundColor,
  borderWidth,
  borderStyle,
  borderRadius,
  borderColor,
  marginTop,
  marginRight,
  marginBottom,
  marginLeft,
  paddingTop,
  paddingRight,
  paddingBottom,
  paddingLeft,
  shadowEnabled,
  shadowX,
  shadowY,
  shadowBlur,
  shadowSpread,
  shadowColor,
  poravnanje,
}: MyCSSProps): Record<string, string> {
  const boxShadow = getShadow(
    shadowEnabled,
    shadowX,
    shadowY,
    shadowBlur,
    shadowSpread,
    shadowColor,
  );

  return {
    fontFamily: font,
    fontSize: size,
    fontWeight: isCheckedBold ? 'bold' : 'normal',
    fontStyle: isCheckedItalic ? 'italic' : '',
    color: textColor,
    backgroundColor,
    borderWidth,
    borderStyle,
    borderColor,
    borderRadius,
    marginTop,
    marginRight,
    marginBottom,
    marginLeft,
    paddingTop,
    paddingRight,
    paddingBottom,
    paddingLeft,
    ...boxShadow,
    textAlign: getPoravnanje(poravnanje),
  };
}
