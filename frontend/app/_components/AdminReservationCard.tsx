"use client";
import { Dispatch, SetStateAction, useState } from "react";
import { RezervacijaPopunjena } from "../_lib/getRezervacije";
import { daysOfWeek2 } from "../_context/CalendarContext";

import { changeReservationStatus } from "../_lib/createRezervacija";

const statusConfig = {
  Pending: {
    className:
      "bg-[var(--restaurant-bg-muted)] text-[var(--restaurant-text)] ring-1 ring-[var(--restaurant-border)]",
    label: "Na čekanju",
  },
  Confirmed: {
    className:
      "bg-[var(--status-success-100)] text-[var(--status-success-800)] ring-1 ring-[var(--status-success-200)]",
    label: "Potvrđena",
  },
  Cancelled: {
    className:
      "bg-[var(--status-danger-50)] text-[var(--status-danger-800)] ring-1 ring-[var(--status-danger-200)]",
    label: "Otkazana",
  },
};

const actionClassName =
  "rounded-full px-3 py-2 text-xs font-semibold text-white shadow-sm transition active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-55";

export function AdminReservationCard({ d }: { d: RezervacijaPopunjena }) {
  const dayOfWeek = new Date(d.dateTime).getDay();
  const [isLoading, setIsLoading] = useState<null | string>(null);
  const [localStatus, setLocalStatus] = useState<string>(d.status);

  return (
    <li
      key={d.reservationId}
      className="space-y-4 rounded-2xl border border-[var(--restaurant-border)] bg-[var(--restaurant-surface)] p-4 transition hover:border-[var(--restaurant-secondary)]/50 sm:p-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--restaurant-text-muted)]">
            Rezervacija
          </p>
          <p className="mt-1 font-semibold text-[var(--restaurant-text)]">
            <time dateTime={d.dateTime.toISOString()}>
              {`${d.dateTime.toISOString().slice(0, 10)} ${d.dateTime.toLocaleTimeString().slice(0, 5)}`}
            </time>{" "}
            <span className="font-normal text-[var(--restaurant-text-muted)]">
              ({daysOfWeek2[dayOfWeek as keyof typeof daysOfWeek2]})
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              statusConfig[localStatus as keyof typeof statusConfig]?.className ||
              "bg-[var(--restaurant-bg-muted)] text-[var(--restaurant-text)]"
            }`}
          >
            {statusConfig[localStatus as keyof typeof statusConfig]?.label ||
              localStatus}
          </span>
          {localStatus === "Pending" && (
            <div className="flex flex-wrap gap-2">
              <StatusButton
                localStatus={localStatus}
                setLocalStatus={setLocalStatus}
                isLoading={isLoading}
                setIsLoading={setIsLoading}
                status="Confirmed"
                reservationId={d.reservationId}
                label="Došao"
                className={`${actionClassName} bg-[var(--status-success-700)] hover:bg-[var(--status-success-800)] focus-visible:outline-[var(--status-success-700)]`}
              />
              <StatusButton
                localStatus={localStatus}
                setLocalStatus={setLocalStatus}
                isLoading={isLoading}
                setIsLoading={setIsLoading}
                status="Cancelled"
                reservationId={d.reservationId}
                label="Nije došao"
                className={`${actionClassName} bg-[var(--status-danger-700)] hover:bg-[var(--status-danger-800)] focus-visible:outline-[var(--status-danger-700)]`}
              />
            </div>
          )}
          {localStatus === "Cancelled" && (
            <StatusButton
              localStatus={localStatus}
              setLocalStatus={setLocalStatus}
              isLoading={isLoading}
              setIsLoading={setIsLoading}
              status="Confirmed"
              reservationId={d.reservationId}
              label="Ipak došao"
              className={`${actionClassName} bg-[var(--status-success-700)] hover:bg-[var(--status-success-800)] focus-visible:outline-[var(--status-success-700)]`}
            />
          )}
          {localStatus === "Confirmed" && (
            <StatusButton
              localStatus={localStatus}
              setLocalStatus={setLocalStatus}
              isLoading={isLoading}
              setIsLoading={setIsLoading}
              status="Cancelled"
              reservationId={d.reservationId}
              label="Ipak nije došao"
              className={`${actionClassName} bg-[var(--status-danger-700)] hover:bg-[var(--status-danger-800)] focus-visible:outline-[var(--status-danger-700)]`}
            />
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-t border-[var(--restaurant-border)] pt-4">
        <p className="rounded-lg bg-[var(--restaurant-bg)] px-3 py-2 text-sm text-[var(--restaurant-text)]">
          <span className="text-[var(--restaurant-text-muted)]">Sto </span>
          <span className="font-semibold">#{d.table?.tableNumber}</span>
        </p>
        <p className="rounded-lg bg-[var(--restaurant-bg)] px-3 py-2 text-sm text-[var(--restaurant-text)]">
          <span className="text-[var(--restaurant-text-muted)]">Gosti </span>
          <span className="font-semibold">
            {d.numberOfPeople} gost{d.numberOfPeople === 1 ? "" : "a"}
          </span>
        </p>
      </div>

      <div className="grid gap-4 border-t border-[var(--restaurant-border)] pt-4 sm:grid-cols-2">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--restaurant-text-muted)]">
            Gost
          </p>
          <p className="mt-1 break-words text-sm font-medium text-[var(--restaurant-text)]">
            {d.user?.name || ""}
          </p>
          <p className="mt-1 break-all text-sm text-[var(--restaurant-text-muted)]">
            {d.user?.email || ""}
          </p>
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--restaurant-text-muted)]">
            Bilješka
          </p>
          <p className="mt-1 whitespace-pre-line break-words text-sm leading-6 text-[var(--restaurant-text)]">
            {d.note || "Nema bilješke"}
          </p>
        </div>
      </div>
    </li>
  );
}

function StatusButton({
  className,
  label,
  localStatus,
  reservationId,
  status,
  isLoading,
  setIsLoading,
  setLocalStatus,
}: {
  className: string;
  label: string;
  localStatus: string;
  reservationId: number;
  isLoading: null | string;
  status: string;
  setIsLoading: Dispatch<SetStateAction<null | string>>;
  setLocalStatus: Dispatch<SetStateAction<string>>;
}) {
  const previousStatus = localStatus;

  return (
    <button
      type="button"
      className={className}
      disabled={!!isLoading}
      onClick={async () => {
        if (isLoading) return;
        setLocalStatus(status);
        setIsLoading(label);
        try {
          await changeReservationStatus(reservationId, status);
        } catch {
          setLocalStatus(previousStatus);
        } finally {
          setIsLoading(null);
        }
      }}
    >
      {isLoading === label ? "Spremam…" : label}
    </button>
  );
}
