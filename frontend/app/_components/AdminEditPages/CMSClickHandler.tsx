"use client";

import { usePathname } from "next/navigation";

import { useSelectMode } from "@/app/_context/CMSContext/selectElementStore";

export default function CMSClickHandler({
  children,
}: {
  children: React.ReactNode;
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
        selectElement(element.id, pathname);
      }}
    >
      {children}
    </div>
  );
}
