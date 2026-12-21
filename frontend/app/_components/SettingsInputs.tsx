"use client";
import { useState } from "react";
import Input, { InputNumber } from "./Input";
import { Restoran } from "../_lib/Interfaces";
import { updateSettings } from "../_lib/updateSettings";
import toast from "react-hot-toast";

function SettingsInputs({ restoran }: { restoran: Restoran }) {
  const [name, setName] = useState(restoran.name || "");
  const [address, setAddress] = useState(restoran.address || "");
  const [phone, setPhone] = useState(restoran.phone || "");
  const [buffer, setBuffer] = useState(restoran.buffer || 0);
  const [trajanjeRezervacije, setTrajanjeRezervacije] = useState(
    restoran.trajanjeRezervacije || 0,
  );
  const [slug, setSlug] = useState(restoran.slug || "");

  return (
    <form
      className="mx-auto w-full max-w-4xl space-y-7 rounded-3xl border border-[var(--restaurant-border)] bg-[var(--restaurant-surface)] p-5 shadow-sm sm:p-8"
      onSubmit={async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);

        try {
          await updateSettings(formData);
          toast.success("Uspješno ažurirani podaci");
        } catch (e) {
          if (e instanceof Error) toast.error(e.message);
          else toast.error("Greška");
        }
      }}
    >
      <header className="border-b border-[var(--restaurant-border)] pb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--restaurant-secondary)]">
          Informacije i rezervacije
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--restaurant-text)]">
          Podešavanja restorana
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--restaurant-text-muted)]">
          Uredite kontaktne podatke i osnovna pravila za rezervacije.
        </p>
      </header>

      <fieldset className="space-y-5">
        <legend className="mb-1 text-lg font-semibold text-[var(--restaurant-text)]">
          Osnovni podaci
        </legend>
        <div className="grid gap-5 md:grid-cols-2">
          <Input
            label="Naziv restorana"
            value={name}
            setValue={setName}
          />
          <Input
            label="Broj telefona"
            value={phone}
            setValue={setPhone}
          />
          <div className="md:col-span-2">
            <Input
              label="Adresa restorana"
              value={address}
              setValue={setAddress}
            />
          </div>
          <div className="md:col-span-2">
            <Input
              label="Slug (URL ime restorana)"
              value={slug}
              setValue={setSlug}
              placeholder="ime-restorana"
            />
            <p className="mt-2 text-sm text-[var(--restaurant-text-muted)]">
              Koristi se u linku vaše stranice, na primjer{" "}
              <span className="font-medium text-[var(--restaurant-text)]">
                /ime-restorana
              </span>
              .
            </p>
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-5 border-t border-[var(--restaurant-border)] pt-6">
        <legend className="mb-1 text-lg font-semibold text-[var(--restaurant-text)]">
          Pravila rezervacija
        </legend>
        <div className="grid gap-5 md:grid-cols-2">
          <InputNumber
            label="Razmak između rezervacija (min)"
            value={buffer}
            setValue={setBuffer}
          />
          <InputNumber
            label="Trajanje rezervacije (min)"
            value={trajanjeRezervacije}
            setValue={setTrajanjeRezervacije}
          />
        </div>
      </fieldset>

      {/* hidden inputs */}
      <input type="hidden" value={restoran.restoranId} name="restoranId" />

      <input
        type="hidden"
        value={name !== restoran.name ? name : ""}
        name="name"
      />
      <input
        type="hidden"
        value={phone !== restoran.phone ? phone : ""}
        name="phone"
      />
      <input
        type="hidden"
        value={address !== restoran.address ? address : ""}
        name="address"
      />
      <input
        type="hidden"
        value={slug !== restoran.slug ? slug : ""}
        name="slug"
      />
      <input
        type="hidden"
        value={buffer !== restoran.buffer ? buffer : ""}
        name="buffer"
      />
      <input
        type="hidden"
        value={
          trajanjeRezervacije !== restoran.trajanjeRezervacije
            ? trajanjeRezervacije
            : ""
        }
        name="trajanjeRezervacije"
      />

      <button
        className="w-full rounded-xl bg-[var(--restaurant-accent)] py-3 font-semibold text-[var(--restaurant-accent-contrast)] transition hover:bg-[var(--restaurant-accent-hover)] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--restaurant-accent)]"
      >
        Sačuvaj promjene
      </button>
    </form>
  );
}

export default SettingsInputs;
