import { useClientJSON } from "@/app/_context/CMSContext/clientJSONStore";
import { Redo2, Undo2 } from "lucide-react";

export default function UndoRedo({ selectedElementId }: { selectedElementId: string }) {

    const {undo,redo,resetElement}=useClientJSON();
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-2 shadow-sm">
      <div className="flex w-full gap-2">
        <button
          type="button"
          onClick={undo}
          className="flex min-w-0 flex-1 items-center justify-center gap-1 rounded-md border border-gray-200 px-2 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100"
        >
          <Undo2 size={14} />
          Undo
        </button>
    
        <button
          type="button"
          onClick={redo}
          className="flex min-w-0 flex-1 items-center justify-center gap-1 rounded-md border border-gray-200 px-2 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100"
        >
          <Redo2 size={14} />
          Redo
        </button>
    
        <button
          type="button"
          onClick={() => resetElement(selectedElementId)}
          className="flex min-w-0 flex-1 items-center justify-center rounded-md bg-red-50 px-2 py-1.5 text-xs font-medium text-red-600 hover:bg-red-100"
        >
          Reset
        </button>
      </div>
    </section>
  );
}
