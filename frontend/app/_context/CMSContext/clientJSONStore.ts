import { MojJSON } from "@/app/_lib/Interfaces";
import { create } from "zustand";

export interface ClientJSONStore {
  /**
   * Json sa servera iz kojeg je store posljednji put napunjen.
   * Služi da ClientJSONProvider zna da su podaci stvarno ubačeni;
   * ne mijenja se kada setElement izmijeni pojedinačne elemente.
   */
  json: Record<string, MojJSON>;
  elements: Set<string>;
  initializedFrom: Record<string, MojJSON> | null;
  changeTracker:number;

  undoData:Record<string, MojJSON> | null;
  redoData:Record<string, MojJSON> | null;
  resetData:Record<string, MojJSON> | null;
  undo:()=>void;
  redo:()=>void;
  resetElement:(elementId: string)=>void;


  initializeJSON: (databaseJSON: Record<string, MojJSON>) => void;

  setElement: (elementId: string, element: MojJSON) => void;
  addClassToElement: (elementId: string, newClass: Record<string, string>) => void;
}

export const useClientJSON = create<ClientJSONStore>((set) => ({
  json: {},
  initializedFrom: null,
  
changeTracker:0,
  undoData: null,
  redoData: null,
  resetData: {},


  elements: new Set<string>(),
  initializeJSON: (databaseJSON) => {
    set({
      undoData: null,
       redoData: null, 
       elements: new Set<string>(),
      json: databaseJSON,
      initializedFrom: databaseJSON,
     resetData: databaseJSON
    });
  },

  setElement: (elementId, element) => {
    
    set((state) => ({
      ...state,
      elements: new Set(state.elements).add(elementId),
      undoData: { ...state.json },
      redoData: null,
      json: {
        ...state.json,
        [elementId]: {
          text: element.text,
          icon: element.icon ?? state.json[elementId]?.icon,
          css: element.css,
        },
      },
    }));
  },
  addClassToElement: (elementId, newClass) => {
    set((state) => ({
      ...state,
      elements:new Set(state.elements).add(elementId),
      undoData: { ...state.json },
      redoData: null,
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
  undo: () => {
    set((state) => {
      if (!state.undoData) return state;
      return {
        ...state,
        changeTracker: state.changeTracker + 1,
        redoData: { ...state.json },
        json: state.undoData,
        undoData: null,
      };
    });
  },
  redo: () => {
    set((state) => {
      if (!state.redoData) return state;
      return {
        ...state,
        changeTracker: state.changeTracker + 1,
        undoData: { ...state.json },
        json: state.redoData,
        redoData: null,
      };
    });
  },
  resetElement: (elementId: string) => {
    set((state) => {
      if (!state.resetData) return state;
      const elements = new Set(state.elements);
elements.delete(elementId);
      return {
        ...state,
  elements,
        undoData: {...state.json},
changeTracker: state.changeTracker + 1,
        json: {
        ...state.json,
        [elementId]: {
text: state.resetData[elementId]?.text,
icon: state.resetData[elementId]?.icon,
          css: {
            ...state.resetData[elementId]?.css,
          },
        },
      },
        redoData: null,
      };
    });
  },
}));