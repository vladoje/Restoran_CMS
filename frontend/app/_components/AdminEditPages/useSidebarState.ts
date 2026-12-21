'use client';

import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';

import { useClientJSON } from '@/app/_context/CMSContext/clientJSONStore';
import {
  type SidebarCSSState,
  defaultStyleState,
  getBoxShadow,
  getPoravnanje,
  stateToCSSObject,
} from './helpers';
import { parseStoredColor } from './colorUtils';
import { useSelectMode } from '@/app/_context/CMSContext/selectElementStore';

/**
 * State sa uvijek definisanom vrijednošću. Setter upisuje ključ u `dirty`
 * da bi se u CSS upisala samo polja koja je korisnik promijenio.
 */
function useDirtyState<T>(
  initial: T,
  key: string,
  dirty: { current: Set<string> },
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(initial);

  function update(next: SetStateAction<T>) {
    dirty.current.add(key);
    setValue(next);
  }

  return [value, update];
}

/**
 * Sav state i sinhronizacija sa Zustand store-om za izabrani element.
 */
export function useSidebarState(selectedElementId: string) {
  const element = useClientJSON((state) => state.json[selectedElementId]);
  const setElement = useClientJSON((state) => state.setElement);

  const restoranId = useSelectMode((state) => state.restoranId);
  const deselectElement = useSelectMode((state) => state.deselectElement);
  const siteId = useSelectMode((state) => state.siteId);

  // Sadrži nazive polja koje je korisnik promijenio od otvaranja sidebara.
  const dirty = useRef(new Set<string>());
  const savedShadow = getBoxShadow(element?.css?.boxShadow);

  const [font, setFont] = useDirtyState(
    element?.css?.fontFamily ?? defaultStyleState.font,
    'font',
    dirty,
  );
  const [size, setSize] = useDirtyState(
    element?.css?.fontSize ?? defaultStyleState.size,
    'size',
    dirty,
  );
  const [text, setText] = useDirtyState(
    element?.text ?? defaultStyleState.text,
    'text',
    dirty,
  );
  const [isCheckedBold, setIsCheckedBold] = useDirtyState(
    element?.css?.fontWeight === 'bold',
    'isCheckedBold',
    dirty,
  );
  const [isCheckedItalic, setIsCheckedItalic] = useDirtyState(
    element?.css?.fontStyle === 'italic',
    'isCheckedItalic',
    dirty,
  );
  const [textColor, setTextColor] = useDirtyState(
    parseStoredColor(element?.css?.color ?? defaultStyleState.textColor),
    'textColor',
    dirty,
  );
  const [backgroundColor, setBackgroundColor] = useDirtyState(
    parseStoredColor(element?.css?.backgroundColor ?? defaultStyleState.backgroundColor),
    'backgroundColor',
    dirty,
  );

  // Border
  const [borderTopWidth, setBorderTopWidth] = useDirtyState(
    element?.css?.borderTopWidth ?? defaultStyleState.borderTopWidth,
    'borderTopWidth',
    dirty,
  );
  const [borderRightWidth, setBorderRightWidth] = useDirtyState(
    element?.css?.borderRightWidth ?? defaultStyleState.borderRightWidth,
    'borderRightWidth',
    dirty,
  );
  const [borderBottomWidth, setBorderBottomWidth] = useDirtyState(
    element?.css?.borderBottomWidth ?? defaultStyleState.borderBottomWidth,
    'borderBottomWidth',
    dirty,
  );
  const [borderLeftWidth, setBorderLeftWidth] = useDirtyState(
    element?.css?.borderLeftWidth ?? defaultStyleState.borderLeftWidth,
    'borderLeftWidth',
    dirty,
  );

  const [borderStyle, setBorderStyle] = useDirtyState(
    element?.css?.borderStyle ?? defaultStyleState.borderStyle,
    'borderStyle',
    dirty,
  );
  const [borderColor, setBorderColor] = useDirtyState(
    parseStoredColor(element?.css?.borderColor ?? defaultStyleState.borderColor),
    'borderColor',
    dirty,
  );
  const [borderRadius, setBorderRadius] = useDirtyState(
    element?.css?.borderRadius ?? defaultStyleState.borderRadius,
    'borderRadius',
    dirty,
  );

  // Margin
  const [marginTop, setMarginTop] = useDirtyState(
    element?.css?.marginTop ?? defaultStyleState.marginTop,
    'marginTop',
    dirty,
  );
  const [marginRight, setMarginRight] = useDirtyState(
    element?.css?.marginRight ?? defaultStyleState.marginRight,
    'marginRight',
    dirty,
  );
  const [marginBottom, setMarginBottom] = useDirtyState(
    element?.css?.marginBottom ?? defaultStyleState.marginBottom,
    'marginBottom',
    dirty,
  );
  const [marginLeft, setMarginLeft] = useDirtyState(
    element?.css?.marginLeft ?? defaultStyleState.marginLeft,
    'marginLeft',
    dirty,
  );

  // Padding
  const [paddingTop, setPaddingTop] = useDirtyState(
    element?.css?.paddingTop ?? defaultStyleState.paddingTop,
    'paddingTop',
    dirty,
  );
  const [paddingRight, setPaddingRight] = useDirtyState(
    element?.css?.paddingRight ?? defaultStyleState.paddingRight,
    'paddingRight',
    dirty,
  );
  const [paddingBottom, setPaddingBottom] = useDirtyState(
    element?.css?.paddingBottom ?? defaultStyleState.paddingBottom,
    'paddingBottom',
    dirty,
  );
  const [paddingLeft, setPaddingLeft] = useDirtyState(
    element?.css?.paddingLeft ?? defaultStyleState.paddingLeft,
    'paddingLeft',
    dirty,
  );

  // Shadow
  const [shadowEnabled, setShadowEnabled] = useDirtyState(
    savedShadow.shadowEnabled,
    'shadowEnabled',
    dirty,
  );
  const [shadowX, setShadowX] = useDirtyState(savedShadow.shadowX, 'shadowX', dirty);
  const [shadowY, setShadowY] = useDirtyState(savedShadow.shadowY, 'shadowY', dirty);
  const [shadowBlur, setShadowBlur] = useDirtyState(savedShadow.shadowBlur, 'shadowBlur', dirty);
  const [shadowSpread, setShadowSpread] = useDirtyState(
    savedShadow.shadowSpread,
    'shadowSpread',
    dirty,
  );
  const [shadowColor, setShadowColor] = useDirtyState(
    parseStoredColor(savedShadow.shadowColor),
    'shadowColor',
    dirty,
  );

  const [poravnanje, setPoravnanje] = useDirtyState(
    getPoravnanje(element?.css?.textAlign) ?? defaultStyleState.poravnanje,
    'poravnanje',
    dirty,
  );

  useEffect(() => {
    if (dirty.current.size === 0) return;

    const cssState: SidebarCSSState = {
      font,
      size,
      isCheckedBold,
      isCheckedItalic,
      textColor: textColor.toString('css'),
      backgroundColor: backgroundColor.toString('css'),
      borderTopWidth,
      borderRightWidth,
      borderBottomWidth,
      borderLeftWidth,
      borderStyle,
      borderRadius,
      borderColor: borderColor.toString('css'),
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
      shadowColor: shadowColor.toString('css'),
      poravnanje,
    };

    const currentCss = useClientJSON.getState().json[selectedElementId]?.css ?? {};
    const nextCss = stateToCSSObject(cssState, dirty.current);

    dirty.current.clear();

    setElement(selectedElementId, {
      text,
      css: {
        ...currentCss,
        ...nextCss,
      },
    });
  }, [
    font,
    size,
    isCheckedBold,
    isCheckedItalic,
    textColor,
    backgroundColor,
    // borderWidth,
    borderTopWidth,
    borderRightWidth,
    borderBottomWidth,
    borderLeftWidth,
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
    text,
    selectedElementId,
    setElement,
  ]);

  return {
    font,
    setFont,
    size,
    setSize,
    text,
    setText,
    isCheckedBold,
    setIsCheckedBold,
    isCheckedItalic,
    setIsCheckedItalic,
    textColor,
    setTextColor,
    backgroundColor,
    setBackgroundColor,
    // borderWidth,
    borderTopWidth,
    setBorderTopWidth,
    borderRightWidth,
    setBorderRightWidth,
    borderBottomWidth,
    setBorderBottomWidth,
    borderLeftWidth,
    setBorderLeftWidth,
    borderStyle,
    setBorderStyle,
    borderColor,
    setBorderColor,
    borderRadius,
    setBorderRadius,
    marginTop,
    setMarginTop,
    marginRight,
    setMarginRight,
    marginBottom,
    setMarginBottom,
    marginLeft,
    setMarginLeft,
    paddingTop,
    setPaddingTop,
    paddingRight,
    setPaddingRight,
    paddingBottom,
    setPaddingBottom,
    paddingLeft,
    setPaddingLeft,
    shadowX,
    setShadowX,
    shadowY,
    setShadowY,
    shadowBlur,
    setShadowBlur,
    shadowSpread,
    setShadowSpread,
    shadowColor,
    setShadowColor,
    shadowEnabled,
    setShadowEnabled,
    poravnanje,
    setPoravnanje,
    siteId,
    restoranId,
    deselectElement,
  };
}

export type SidebarState = ReturnType<typeof useSidebarState>;
