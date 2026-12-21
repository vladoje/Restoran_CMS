import { RezervacijaPopunjena } from "@/app/_lib/getRezervacije";
import { MiniCalendar } from "@mantine/dates";
import { Dispatch, SetStateAction } from "react";

export function Kalendar({
  listOrTable,
  setListOrTable,
  filterDatum,
  setFilterDatum,
  label,
  order,
  sortedRezervacija,
  setVisibleCount,
  setOrder,
}: {
  listOrTable: string;
  setListOrTable: Dispatch<SetStateAction<string>>;
  filterDatum: string | null;
  setFilterDatum: Dispatch<SetStateAction<string | null>>;
  label: string;
  order: string;
  sortedRezervacija: RezervacijaPopunjena[];
  setVisibleCount: Dispatch<SetStateAction<number>>;
  setOrder: Dispatch<SetStateAction<string>>;
}) {
  const now = new Date();
  const danas = now.toISOString().slice(0, 10);

  let day = now.getDay();
  if (day === 0) day = 7;

  const diff = day - 1;

  const monday = new Date(now);
  monday.setDate(now.getDate() - diff);

  const defaultDate = monday.toISOString().slice(0, 10);
  return (
    <div className="mb-6 flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-between">
      <div>
        <button
          className="rounded-xl bg-[var(--restaurant-bg-muted)] px-4 py-2 text-sm font-medium text-[var(--restaurant-text)] transition hover:bg-[var(--restaurant-border)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--restaurant-accent)]"
          onClick={() =>
            setListOrTable((l) => (l === "list" ? "tables" : "list"))
          }
        >
          {listOrTable === "tables"
            ? "Lista rezervacija"
            : "Lista po stolovima"}
        </button>
      </div>
      <div className="rounded-xl border border-[var(--restaurant-border)] bg-[var(--restaurant-bg)] p-3 shadow-sm sm:p-4">
        <MiniCalendar
          value={filterDatum}
          onChange={setFilterDatum}
          numberOfDays={7}
          className="mx-auto"
          defaultDate={defaultDate}
          minDate={label === "Predstojece rezervacije" ? danas : undefined}
          maxDate={label !== "Predstojece rezervacije" ? danas : undefined}
          getDayProps={(date) => {
            const hasReservation = sortedRezervacija.some(
              (r) => new Date(r.dateTime).toISOString().slice(0, 10) === date,
            );

            return {
              style: {
                backgroundColor: hasReservation ? "var(--restaurant-accent)" : undefined,
                color: hasReservation ? "white" : undefined,
                borderRadius: "8px",
              },
            };
          }}
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        {/* Sve rezervacije */}
        <button
          onClick={() => {
            setFilterDatum(null);
            setVisibleCount(3);
          }}
          className="rounded-lg bg-[var(--restaurant-bg-muted)] px-4 py-2 text-sm font-medium text-[var(--restaurant-text)] transition hover:bg-[var(--restaurant-border)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--restaurant-accent)]"
        >
          {listOrTable === "tables" ? "Danas" : "Sve Rezervacije"}
        </button>

        {/* Toggle */}
        {listOrTable === "list" && (
          <div className="flex overflow-hidden rounded-lg border border-[var(--restaurant-border)]">
            <button
              onClick={() => setOrder("desc")}
              className={`px-4 py-2 text-sm font-medium w-32.5 transition ${
                order === "desc"
                  ? "bg-[var(--restaurant-accent)] text-[var(--restaurant-accent-contrast)]"
                  : "bg-[var(--restaurant-bg-muted)] text-[var(--restaurant-text)] hover:bg-[var(--restaurant-border)]"
              }`}
              aria-pressed={order === "desc"}
              type="button"
            >
              Najnovije
            </button>

            <button
              onClick={() => setOrder("asc")}
              className={`px-4 py-2 text-sm font-medium w-32.5 transition ${
                order === "asc"
                  ? "bg-[var(--restaurant-accent)] text-[var(--restaurant-accent-contrast)]"
                  : "bg-[var(--restaurant-bg-muted)] text-[var(--restaurant-text)] hover:bg-[var(--restaurant-border)]"
              }`}
              aria-pressed={order === "asc"}
              type="button"
            >
              Najstarije
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
