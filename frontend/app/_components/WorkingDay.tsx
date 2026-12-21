"use client";

import { daysOfWeek2 } from "../_context/CalendarContext";
import { useActiveDays } from "../_context/store";
import { OpeningHour } from "../_lib/Interfaces";

export function WorkingDay({ dan, i }: { dan: OpeningHour; i: number }) {
  const toggleDay = useActiveDays((state) => state.toggleDay);
  const activeDays = useActiveDays((state) => state.activeDays);
  const ToggleHours = useActiveDays((state) => state.ToggleHours);

  return (
    <li className="py-5 px-3">
      <div className="flex items-center justify-between mb-4">
        <span
          className={`font-bold ${activeDays[i].isOpen ? "text-gray-800" : "text-gray-400"}`}
        >
          {daysOfWeek2[dan.dayOfWeek as keyof typeof daysOfWeek2]}
        </span>

        {/* PRAVI TOGGLE ELEMENT */}
        <button
          type="button"
          aria-label={`${daysOfWeek2[dan.dayOfWeek as keyof typeof daysOfWeek2]}: ${activeDays[i].isOpen ? "otvoreno" : "zatvoreno"}`}
          aria-pressed={activeDays[i].isOpen}
          onClick={() => toggleDay(i)}
          className={`flex h-6 w-12 items-center rounded-full p-1 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--restaurant-accent)] ${
            activeDays[i].isOpen
              ? "bg-[var(--restaurant-accent)] hover:bg-[var(--restaurant-accent-hover)]"
              : "bg-[var(--restaurant-border)] hover:bg-[var(--restaurant-bg-muted)]"
          }`}
        >
          <div
            className={`h-4 w-4 transform rounded-full bg-white shadow-md transition-transform duration-300 ${
              activeDays[i].isOpen ? "translate-x-6" : "translate-x-0"
            }`}
          />
        </button>
      </div>

      {activeDays[i].isOpen ? (
        <div className="grid grid-cols-2 gap-4 animate-in fade-in zoom-in-95 duration-200">
          <div className="relative">
            <span className="absolute -top-2 left-3 px-1 bg-white text-[10px] font-bold text-gray-400 uppercase">
              Od
            </span>
            <input
              onChange={(e) =>
                ToggleHours(e.target.value, activeDays[i].endTime, i)
              }
              defaultValue={dan.startTime}
              type="time"
              className="w-full rounded-xl border border-[var(--restaurant-border)] bg-[var(--restaurant-surface)] px-4 py-3 text-sm font-semibold text-[var(--restaurant-text)] outline-none transition focus:border-[var(--restaurant-accent)] focus:ring-2 focus:ring-[var(--restaurant-accent)]/20"
            />
          </div>
          <div className="relative">
            <span className="absolute -top-2 left-3 px-1 bg-white text-[10px] font-bold text-gray-400 uppercase">
              Do
            </span>
            <input
              onChange={(e) =>
                ToggleHours(activeDays[i].startTime, e.target.value, i)
              }
              defaultValue={dan.endTime}
              type="time"
              className="w-full rounded-xl border border-[var(--restaurant-border)] bg-[var(--restaurant-surface)] px-4 py-3 text-sm font-semibold text-[var(--restaurant-text)] outline-none transition focus:border-[var(--restaurant-accent)] focus:ring-2 focus:ring-[var(--restaurant-accent)]/20"
            />
          </div>
        </div>
      ) : (
        <p className="text-xs text-gray-400 italic">Ovaj dan salon ne radi.</p>
      )}
    </li>
  );
}
