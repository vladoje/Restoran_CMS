"use client";

import { useSelectMode } from "@/app/_context/CMSContext/selectElementStore";



export default function CMSClickHandler({
  children,
}: {
  children: React.ReactNode;
}) {
  const selectElement = useSelectMode(
    (state) => state.selectElement
  );

  return (
    <div
      onClick={(e) => {
        const target = e.target as HTMLElement;

        const element = target.closest("[id]") as HTMLElement | null;

        if (!element) return;

        e.stopPropagation();
        selectElement(element.id);
        console.log(element.id);
        
        
      }}
    >
      {children}
    </div>
  );
}