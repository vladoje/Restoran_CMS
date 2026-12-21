'use client';

import { usePathname } from 'next/navigation';

import { useSelectMode } from '@/app/_context/CMSContext/selectElementStore';

/**
 * Vizuelno označava izabrani element u preview-u.
 *
 * Namjerno NE dira json/store i ne upisuje border u CMS podatke.
 * `outline` ne utiče na layout (za razliku od `border`), ne mijenja
 * veličinu elementa i ne može se slučajno sačuvati kao stil sajta.
 *
 * Pravilo je ograničeno na [data-cms-preview] jer npr. AdminEditNavigation
 * koristi isti id="header-navigation" kao header u preview-u.
 */
export function SelectedElementOutline() {
  const pathname = usePathname();
  const selectedElementId = useSelectMode((state) => state.selectedElementId);
  const selectedOnPath = useSelectMode((state) => state.selectedOnPath);

  // Selekcija sa druge stranice se ne prikazuje, čak i prije nego Sidebar
  // effect stigne da očisti store.
  if (!selectedElementId || selectedOnPath !== pathname) return null;

  const escapedId =
    typeof CSS === 'undefined' ? selectedElementId : CSS.escape(selectedElementId);

  return (
    <style>{`
      [data-cms-preview] [id="${escapedId}"] {
        outline: 2px solid var(--restaurant-accent) !important;
        outline-offset: -2px !important;
      }
    `}</style>
  );
}
