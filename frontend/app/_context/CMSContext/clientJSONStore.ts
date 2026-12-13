import { MojJSON } from "@/app/_lib/Interfaces";
import { create } from "zustand";

export interface ClientJSONStore {
  json: Record<string, MojJSON>;

  /**
   * Json sa servera iz kojeg je store posljednji put napunjen.
   * Služi da ClientJSONProvider zna da su podaci stvarno ubačeni;
   * ne mijenja se kada setElement izmijeni pojedinačne elemente.
   */
  initializedFrom: Record<string, MojJSON> | null;

  initializeJSON: (databaseJSON: Record<string, MojJSON>) => void;

  setElement: (elementId: string, element: MojJSON) => void;
  addClassToElement: (elementId: string, newClass: Record<string, string>) => void;
}

export const useClientJSON = create<ClientJSONStore>((set) => ({
  json: {},
  initializedFrom: null,

  initializeJSON: (databaseJSON) => {
    set({
      json: databaseJSON,
      initializedFrom: databaseJSON,
    });
  },

  setElement: (elementId, element) => {
    set((state) => ({
      json: {
        ...state.json,
        [elementId]: element,
      },
    }));
  },
  addClassToElement: (elementId, newClass) => {
    set((state) => ({
      json: {
        ...state.json,
        [elementId]: {
          text: state.json[elementId]?.text,
          icon: state.json[elementId]?.icon,
          css: {
            ...state.json[elementId]?.css,
            ...newClass,
          },
        },
      },
    }));
  },
  
}));