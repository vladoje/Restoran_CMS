import { RezervacijaPopunjena } from "@/app/_lib/getRezervacije";
import {
  OpeningHour,
  Restoran,
  Rezervacija,
  SlobodanDan,
  
} from "@/app/_lib/Interfaces";
import { getTimeRange } from "@mantine/dates";
import { useMemo } from "react";

export function useDisableTime(
  rezervacije: Rezervacija[],
  restoran: Restoran | null,
  date: string | null,
  tableId: number | null,
  editData?:RezervacijaPopunjena
) {
  const buffer = restoran?.buffer;
  const reservationDuration = restoran?.trajanjeRezervacije;

  return useMemo(() => {
    if (buffer === undefined || reservationDuration === undefined) {
      console.error(
        "useDisableTime cannot calculate reservation conflicts without restaurant settings.",
      );
      return [];
    }

    return rezervacije
    .filter((rez) =>editData?rez.tableId !== editData.tableId:true)
      .filter((rez) => rez.tableId === tableId)//prodji kroz rezervacije i ako je rezervacija nije za ovaj sto izbaci je
      .filter((rez) => {
        const localDate = new Date(rez.dateTime);
        return localDate.toISOString().slice(0, 10) === date;
      })//prodji kroz rezervacije za sto i odbaci one koje nisu za pasirani datum
      .map((rez) => {
        const localDate = new Date(rez.dateTime);

        let startMinutes =
          localDate.getMinutes() -
          buffer -
          reservationDuration;
        let startHours = localDate.getHours();
        while (startMinutes < 0) {
          startMinutes += 60;
          startHours -= 1;
        }

        let endMinutes =
          localDate.getMinutes() +
          buffer +
          reservationDuration;
        let endHours = localDate.getHours();
        while (endMinutes >= 60) {
          endMinutes -= 60;
          endHours += 1;
        }

        const startTime = `${String(startHours).padStart(2, "0")}:${String(startMinutes).padStart(2, "0")}`;
        const endTime = `${String(endHours).padStart(2, "0")}:${String(endMinutes).padStart(2, "0")}`;
        return getTimeRange({
          startTime,
          endTime,
          interval: "00:05",
        });
      })
      .flat();
  }, [
    rezervacije,
    tableId,
    date,
    buffer,
    reservationDuration,
    editData
  ]);
}
export function useOpeningHour(
  specialDates: SlobodanDan[],
  openingHours: OpeningHour[],
  date: string | null,
) {
  const specijalniDan = specialDates.find((datum) => datum.date === date);
  let danasnjiDan = new Date(date || "").getDay() - 1;

  if (danasnjiDan === -1) danasnjiDan = 6;
  if (danasnjiDan === 0) danasnjiDan = 0;
  const openingHour: OpeningHour | undefined = openingHours.find(
    (dan) => dan.dayOfWeek === danasnjiDan,
  );
  return { specijalniDan, openingHour };
}
