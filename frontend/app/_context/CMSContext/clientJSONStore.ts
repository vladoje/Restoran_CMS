import { MojJSON } from "@/app/_components/User/UserReservations/ReservationList";
import { create } from "zustand";

export interface ClientJSONStore {
  json: Record<string, MojJSON>;

  initializeJSON: (databaseJSON: Record<string, MojJSON>) => void;

  setElement: (elementId: string, element: MojJSON) => void;
}

export const useClientJSON = create<ClientJSONStore>((set) => ({
  json: {},

  initializeJSON: (databaseJSON) => {
    set({
      json: databaseJSON,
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
}));