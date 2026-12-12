'use client';

import { useEffect, useRef, useState } from 'react';
import { parseColor } from '@heroui/react';

import { useClientJSON } from '@/app/_context/CMSContext/clientJSONStore';
import type { MojJSON } from '@/app/_lib/Interfaces';
import {
  type MyCSSProps,
  getBoxShadow,
  getPoravnanje,
  stateToCSSObject,
} from './helpers';

/**
 * Jednom puni Zustand store sa json-om dobijenim sa servera.
 * Bitno je da se pozove iz komponente koja je uvijek montirana,
 * a ne iz SidebarWrapper-a koji se remountuje pri promjeni selekcije.
 */
export function useInitializeClientJSON(json: Record<string, MojJSON>) {
  const initializeJSON = useClientJSON((state) => state.initializeJSON);

  useEffect(() => {
    initializeJSON(json);
  }, [json, initializeJSON]);
}

/**
 * Sav state i sinhronizacija sa Zustand store-om za izabrani element.
 */
export function useSidebarState(selectedElementId: string) {
  const element = useClientJSON((state) => state.json[selectedElementId]);
  const setElement = useClientJSON((state) => state.setElement);

  const [font, setFont] = useState(element?.css?.fontFamily ?? '');
  const [size, setSize] = useState(element?.css?.fontSize ?? '12px');
  const [text, setText] = useState(element?.text ?? '');
  const [isCheckedBold, setIsCheckedBold] = useState(
    element?.css?.fontWeight === 'bold',
  );
  const [isCheckedItalic, setIsCheckedItalic] = useState(
    element?.css?.fontStyle === 'italic',
  );
  const [textColor, setTextColor] = useState(
    parseColor(element?.css?.color || '#ff0000'),
  );
  const [backgroundColor, setBackgroundColor] = useState(
    parseColor(element?.css?.backgroundColor || '#ffffff'),
  );

  // Border
  const [borderWidth, setBorderWidth] = useState(element?.css?.borderWidth || '0px');
  const [borderStyle, setBorderStyle] = useState(
    element?.css?.borderStyle || 'solid',
  );
  const [borderColor, setBorderColor] = useState(
    parseColor(element?.css?.borderColor || '#000000'),
  );
  const [borderRadius, setBorderRadius] = useState(
    element?.css?.borderRadius || '0px',
  );

  // Margin
  const [marginTop, setMarginTop] = useState(element?.css?.marginTop || '0px');
  const [marginRight, setMarginRight] = useState(element?.css?.marginRight || '0px');
  const [marginBottom, setMarginBottom] = useState(
    element?.css?.marginBottom || '0px',
  );
  const [marginLeft, setMarginLeft] = useState(element?.css?.marginLeft || '0px');

  // Padding
  const [paddingTop, setPaddingTop] = useState(element?.css?.paddingTop || '0px');
  const [paddingRight, setPaddingRight] = useState(
    element?.css?.paddingRight || '0px',
  );
  const [paddingBottom, setPaddingBottom] = useState(
    element?.css?.paddingBottom || '0px',
  );
  const [paddingLeft, setPaddingLeft] = useState(
    element?.css?.paddingLeft || '0px',
  );

  // Shadow
  const savedShadow = getBoxShadow(element?.css?.boxShadow);

  const [shadowX, setShadowX] = useState(savedShadow.shadowX);
  const [shadowY, setShadowY] = useState(savedShadow.shadowY);
  const [shadowBlur, setShadowBlur] = useState(savedShadow.shadowBlur);
  const [shadowSpread, setShadowSpread] = useState(savedShadow.shadowSpread);
  const [shadowColor, setShadowColor] = useState(
    parseColor(savedShadow.shadowColor),
  );
  const [shadowEnabled, setShadowEnabled] = useState(savedShadow.shadowEnabled);

  const [poravnanje, setPoravnanje] = useState(
    getPoravnanje(element?.css?.textAlign || 'center'),
  );

  // Preskačemo prvo pokretanje efekta: tada su vrijednosti već iste kao u store-u,
  // a upisivanje bi moglo da pokvari stilove koje sidebar ne uređuje.
  const lastWrittenSignature = useRef<string | null>(null);

  useEffect(() => {
    const cssState: MyCSSProps = {
      font,
      size,
      isCheckedBold,
      isCheckedItalic,
      textColor: textColor.toString('css'),
      backgroundColor: backgroundColor.toString('css'),
      borderWidth,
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

    const signature = JSON.stringify({ text, cssState });

    if (lastWrittenSignature.current === null) {
      lastWrittenSignature.current = signature;
      return;
    }

    if (lastWrittenSignature.current === signature) return;

    lastWrittenSignature.current = signature;

    // Spajamo sa postojećim CSS-om da ne izgubimo stilove koje sidebar ne pokriva
    // (lineHeight, opacity, display, gap i slično).
    const currentCss =
      useClientJSON.getState().json[selectedElementId]?.css ?? {};

    setElement(selectedElementId, {
      text,
      css: {
        ...currentCss,
        ...stateToCSSObject(cssState),
      },
    });
  }, [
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
    borderWidth,
    setBorderWidth,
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
  };
}

export type SidebarState = ReturnType<typeof useSidebarState>;
