'use client';

import { useEffect, type ReactNode } from 'react';

import { useClientJSON } from './clientJSONStore';
import type { MojJSON } from '@/app/_lib/Interfaces';

/**
 * Puni clientJSON store tačno jednom za dati json sa servera.
 *
 * Djeca se ne renderuju dok store zaista ne sadrži taj json, jer EditHeader,
 * EditFooter i ostale editor komponente čitaju npr. json['header'].css.
 * Bez ovoga prvi render radi sa praznim store-om i baca TypeError prije nego
 * što useEffect stigne da ubaci podatke, pa se store nikad ne napuni.
 */
export function ClientJSONProvider({
  initialJSON,
  children,
}: {
  initialJSON: Record<string, MojJSON>;
  children: ReactNode;
}) {
  const initializeJSON = useClientJSON((state) => state.initializeJSON);
  const isReady = useClientJSON(
    (state) => state.initializedFrom === initialJSON,
  );

  useEffect(() => {
    initializeJSON(initialJSON);
  }, [initialJSON, initializeJSON]);

  if (!isReady) return null;

  return <>{children}</>;
}
