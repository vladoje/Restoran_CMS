"use client";

import { usePathname } from "next/navigation";

import { useSelectMode } from "@/app/_context/CMSContext/selectElementStore";

export default function CMSClickHandler({
  children,
  siteId,
  restoranId,
}: {
  children: React.ReactNode;
  siteId: number | null;
  restoranId: number | null;
}) {
  const selectElement = useSelectMode((state) => state.selectElement);
  const pathname = usePathname();

  return (
    <div
      onClick={(e) => {
        const target = e.target as HTMLElement;

        const element = target.closest("[id]") as HTMLElement | null;

        if (!element) return;

        e.stopPropagation();
        selectElement(element.id, pathname, restoranId, siteId);
        // console.log( element.id);
      }}
    >
      {children}
    </div>
  );
}
