"use client";

import { useState } from "react";

import { RezervacijaPopunjena } from "../_lib/getRezervacije";

import { OpeningHour, Sto } from "../_lib/Interfaces";
import { Kalendar } from "./Rezervacije/Kalendar";
import { ListaRezervacija } from "./Rezervacije/ListaRezervacija";
import { TabelaRezervacija } from "./Rezervacije/TabelaRezervacija";

function AdminSveRezervacije({
  sortedRezervacija,
  label = "Predstojece rezervacije",
  stolovi,
  radnoVrijeme,
}: {
  sortedRezervacija: RezervacijaPopunjena[];
  stolovi: Sto[];
  radnoVrijeme: OpeningHour[];
  label?: string;
}) {
  const [listOrTable, setListOrTable] = useState("list");
  const [order, setOrder] = useState("asc");
  const [visibleCount, setVisibleCount] = useState(3);
  const [filterDatum, setFilterDatum] = useState<null | string>(null);
  let rezervacije: RezervacijaPopunjena[] = [];
  if (order === "desc")
    rezervacije = [...sortedRezervacija].sort((a, b) => {
      return new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime();
    });
  if (order === "asc")
    rezervacije = [...sortedRezervacija].sort((a, b) => {
      return new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime();
    });
  const filteredRezervacije = filterDatum
    ? rezervacije.filter(
        (d) => d.dateTime.toISOString().slice(0, 10) === filterDatum,
      )
    : rezervacije;

  const visibleRezervacije = filteredRezervacije.slice(0, visibleCount);

  if (!rezervacije || (rezervacije.length === 0 && !filterDatum)) {
    return (
      <section className="rounded-3xl border border-[var(--restaurant-border)] bg-[var(--restaurant-surface)] p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-semibold text-[var(--restaurant-text)]">
          {label}
        </h2>
        <p className="mt-3 rounded-2xl bg-[var(--restaurant-bg-muted)] px-4 py-6 text-sm text-[var(--restaurant-text-muted)]">
          {label === "Predstojece rezervacije"
            ? "Nema rezervacija u narednih 30 dana."
            : "Nema zastarjelih rezervacija."}
        </p>
      </section>
    );
  }

  return (
    <section className="mb-4 rounded-3xl border border-[var(--restaurant-border)] bg-[var(--restaurant-surface)] p-4 shadow-sm sm:p-6">
      <h2 className="mb-5 text-xl font-semibold text-[var(--restaurant-text)]">
        {filterDatum ? `Rezervacije za ${filterDatum}` : label}
      </h2>

      <Kalendar
        order={order}
        setOrder={setOrder}
        label={label}
        listOrTable={listOrTable}
        setFilterDatum={setFilterDatum}
        setListOrTable={setListOrTable}
        setVisibleCount={setVisibleCount}
        filterDatum={filterDatum}
        sortedRezervacija={rezervacije}
      />
      {listOrTable === "list" && (
        <ListaRezervacija
          visibleRezervacije={visibleRezervacije}
          filterDatum={filterDatum}
          sortedRezervacija={filteredRezervacije}
          setVisibleCount={setVisibleCount}
          visibleCount={visibleCount}
        />
      )}

      {listOrTable === "tables" && (
        <TabelaRezervacija
          filterDatum={filterDatum}
          stolovi={stolovi}
          radnoVrijeme={radnoVrijeme}
          filteredRezervacije={filteredRezervacije}
        />
      )}
    </section>
  );
}

export default AdminSveRezervacije;
