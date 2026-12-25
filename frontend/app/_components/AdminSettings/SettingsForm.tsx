'use client';

import { useState, type FormEvent } from 'react';
import toast from 'react-hot-toast';
import { Restoran } from '../../_lib/Interfaces';
import { updateSettings } from '../../_lib/updateSettings';
import ReservationRulesFields from './ReservationRulesFields';
import RestaurantBasicsFields from './RestaurantBasicsFields';

function SettingsForm({ restoran }: { restoran: Restoran }) {
  const [name, setName] = useState(restoran.name || '');
  const [address, setAddress] = useState(restoran.address || '');
  const [phone, setPhone] = useState(restoran.phone || '');
  const [buffer, setBuffer] = useState(restoran.buffer || 0);
  const [trajanjeRezervacije, setTrajanjeRezervacije] = useState(restoran.trajanjeRezervacije || 0);
  const [slug, setSlug] = useState(restoran.slug || '');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    try {
      await updateSettings(formData);
      toast.success('Uspješno ažurirani podaci');
    } catch (error) {
      if (error instanceof Error) toast.error(error.message);
      else toast.error('Greška');
    }
  };

  return (
    <form
      className="mx-auto w-full max-w-4xl space-y-7 rounded-3xl border border-(--restaurant-border) bg-(--restaurant-surface) p-5 shadow-sm sm:p-8"
      onSubmit={handleSubmit}
    >
      <header className="border-b border-(--restaurant-border) pb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-(--restaurant-secondary)">
          Informacije i rezervacije
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-(--restaurant-text)">
          Podešavanja restorana
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-(--restaurant-text-muted)">
          Uredite kontaktne podatke i osnovna pravila za rezervacije.
        </p>
      </header>

      <RestaurantBasicsFields
        name={name}
        setName={setName}
        phone={phone}
        setPhone={setPhone}
        address={address}
        setAddress={setAddress}
        slug={slug}
        setSlug={setSlug}
      />
      <ReservationRulesFields
        buffer={buffer}
        setBuffer={setBuffer}
        trajanjeRezervacije={trajanjeRezervacije}
        setTrajanjeRezervacije={setTrajanjeRezervacije}
      />

      {/* hidden inputs */}
      <input type="hidden" value={restoran.restoranId} name="restoranId" />
      <input type="hidden" value={name !== restoran.name ? name : ''} name="name" />
      <input type="hidden" value={phone !== restoran.phone ? phone : ''} name="phone" />
      <input type="hidden" value={address !== restoran.address ? address : ''} name="address" />
      <input type="hidden" value={slug !== restoran.slug ? slug : ''} name="slug" />
      <input type="hidden" value={buffer !== restoran.buffer ? buffer : ''} name="buffer" />
      <input
        type="hidden"
        value={trajanjeRezervacije !== restoran.trajanjeRezervacije ? trajanjeRezervacije : ''}
        name="trajanjeRezervacije"
      />

      <button className="w-full rounded-xl bg-(--restaurant-accent) py-3 font-semibold text-(--restaurant-accent-contrast) transition hover:bg-(--restaurant-accent-hover) active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--restaurant-accent)">
        Sačuvaj promjene
      </button>
    </form>
  );
}

export default SettingsForm;
