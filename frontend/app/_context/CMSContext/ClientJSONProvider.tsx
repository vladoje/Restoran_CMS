'use client';

import { useEffect, type ReactNode } from 'react';

import { useClientJSON } from './clientJSONStore';
import type { MojJSON } from '@/app/_lib/Interfaces';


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
