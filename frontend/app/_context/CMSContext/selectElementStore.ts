import { create } from "zustand";

export interface SelectElementStore {
  selectedElementId: string;
  /**
   * Putanja na kojoj je element izabran. Selekcija važi samo za tu stranicu,
   * pa outline ne može ostati na istoj komponenti (header/footer) poslije
   * prelaska na drugu stranicu.
   */
  selectedOnPath: string;
  restoranId: number | null;
  siteId: number | null;
  selectElement: (id: string, path: string, restoranId: number|null, siteId: number|null  ) => void;
  deselectElement: () => void;
}
export const useSelectMode = create<SelectElementStore>((set) => ({
  selectedElementId: "",
  selectedOnPath: "",
  restoranId: null,
  siteId: null,
  selectElement: (id: string, path: string, restoranId: number|null, siteId: number|null  ) => {
    set(() => {
      return {
        selectedElementId: id,
        selectedOnPath: path,
        restoranId: restoranId,
        siteId: siteId,
      };
    });
  },
  deselectElement: () => {
    set(() => {
      return {
        selectedElementId: "",
        selectedOnPath: "",
        restoranId: null,
        siteId: null,
      };
    });
  },
}));
/*
font https://ae9is.github.io/react-fontpicker/
boja npx untitledui@latest add color-picker https://www.untitledui.com/react/components/color-pickers
tekst
border-radius (0-30)
poravnanje (lijevo,centar,desno)
border (0-10)
boja bordera
padding (0-48)
margina (0-48)
velicina fonta (12-48(72))
shadow (none 2xl xl lg md sm xs 2xs)
shadow boja
font weight (bold italic)
*/
//napraviti sidebar za editovanje ovih vrijednostiS