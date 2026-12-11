'use client';
import { MojJSON, Rezervacija, Sto } from '@/app/_lib/Interfaces';
import { useState } from 'react';
import Modal from '../../Modal';
import { CloseButton } from '../Profile/ProfileActions';
import { deleteReservation } from '@/app/_lib/updateDeletereservation';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { useModal } from '@/app/_hooks/useModal';
export default function HomepageReservationList({
  json,
  activeReservations,
  allTables,
  isEditing=false,
  slug
}: {
  json: Record<string, MojJSON>;
  activeReservations: Rezervacija[];
  allTables: Sto[];
  isEditing?:boolean;
  slug: string;
}) {
  const [numToShow, setNumToShow] = useState<number>(3);

  return (
    <div id="homepage-rezervacije" style={json['homepage-rezervacije'].css || {}}>
      <h2 id="homepage-rezervacije-naslov" style={json['homepage-rezervacije-naslov'].css || {}}>
        {json['homepage-rezervacije-naslov'].text}
      </h2>

      {!activeReservations.length ? (
        <NemaRezervacija json={json} />
      ) : (
        activeReservations.map((res: Rezervacija, i) => {
          while (i < numToShow) {
            const datum = `${res.dateTime.getDate()}.${res.dateTime.getMonth() + 1}.${res.dateTime.getFullYear()}.`;
            const sati =
              res.dateTime.getHours() < 10
                ? `0${res.dateTime.getHours()}`
                : res.dateTime.getHours();
            const minuta =
              res.dateTime.getMinutes() < 10
                ? `0${res.dateTime.getMinutes()}`
                : res.dateTime.getMinutes();
            const start = `${sati}:${minuta}`;

            return (
              <div  key={i}>
              <Modal>
                <ReservationCard   
                slug={slug}
                isEditing={isEditing}
                 json={json}
                 i={i}
                 datum={datum}
                 start={start}
                 res={res}
                 allTables={allTables}
                 />
              </Modal>
                 </div>
            );
          }
        })
      )}
      {activeReservations.length > 3 && (
        <button
          onClick={() => {
            setNumToShow((n) =>
              n === activeReservations.length
                ? Math.max(n - 3, 3)
                : Math.min(n + 3, activeReservations.length),
            );
          }}
          style={json['homepage-rezervacije-show-more'].css || {}}
        >
          {numToShow === activeReservations.length
            ? json['homepage-rezervacije-show-less'].text
            : json['homepage-rezervacije-show-more'].text}
        </button>
      )}
    </div>
  );
}
function ReservationCard({
  json,
  i,
  datum,
  start,
  res,
  allTables,
  isEditing=false,
  slug
}: {
  json: Record<string, MojJSON>;
  i: number;
  datum: string;
  start: string;
  res: Rezervacija;
  allTables: Sto[];
  isEditing?:boolean;
  slug: string;
}) {
  const [reservationId, setReservationId] = useState<number | null>(null);
  const router = useRouter();
  const { close } = useModal();
  return (
    <div>
      <div
        key={i}
        id="homepage-rezervacije-rezervacija"
        className="@container"
        style={json['homepage-rezervacije-rezervacija'].css || {}}
      >
        <div className="flex flex-col gap-3 @min-[600px]:flex-row @min-[600px]:justify-between @min-[600px]:items-start">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span
                id="homepage-rezervacije-datum"
                style={json['homepage-rezervacije-datum'].css || {}}
              >
                {datum}
              </span>
              <span
                id="homepage-rezervacije-tacka"
                style={json['homepage-rezervacije-tacka'].css || {}}
              >
                {json['homepage-rezervacije-tacka'].text}
              </span>
              <span
                id="homepage-rezervacije-start"
                style={json['homepage-rezervacije-start'].css || {}}
              >
                {start}
              </span>
              <span
                id="homepage-rezervacije-tacka"
                style={json['homepage-rezervacije-tacka'].css || {}}
              >
                {json['homepage-rezervacije-tacka'].text}
              </span>
              <span
                id="homepage-rezervacije-gost"
                style={json['homepage-rezervacije-gost'].css || {}}
              >
                {res.numberOfPeople} {res.numberOfPeople > 1 ? 'gosta' : 'gost'}
              </span>
            </div>
            <div id="homepage-rezervacije-sto" style={json['homepage-rezervacije-sto'].css || {}}>
              Sto {allTables.find((t) => t.tableId === res.tableId)?.tableNumber}
            </div>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              id="homepage-rezervacije-izmjeni"
              style={json['homepage-rezervacije-izmjeni'].css || {}}
              disabled={isEditing}
              onClick={()=>!isEditing&&router.push(`/${slug}/editReservation?res=${res.reservationId}`)}
            >
              {json['homepage-rezervacije-izmjeni'].text}
            </button>
            <Modal.Open   opens={isEditing?"":"otkazi"}>
              <button
              disabled={isEditing}
                id="homepage-rezervacije-otkazi"
                style={json['homepage-rezervacije-otkazi'].css || {}}
                onClick={() => setReservationId(res.reservationId)}
              >
                {json['homepage-rezervacije-otkazi'].text}
              </button>
            </Modal.Open>
          </div>
        </div>
      </div>
      <Modal.Window name="otkazi">
        <div id="homepage-rezervacije-modal" style={json['homepage-rezervacije-modal'].css || {}}>
          <div
            id="homepage-rezervacije-modal-icon"
            style={json['homepage-rezervacije-modal-icon'].css || {}}
          >
            !
          </div>

          <h2
            id="homepage-rezervacije-modal-naslov"
            style={json['homepage-rezervacije-modal-naslov'].css || {}}
          >
            {json['homepage-rezervacije-modal-naslov'].text}
          </h2>

          <p
            id="homepage-rezervacije-modal-opis"
            style={json['homepage-rezervacije-modal-opis'].css || {}}
          >
            {json['homepage-rezervacije-modal-opis'].text}
          </p>

          <div
            id="homepage-rezervacije-modal-dugmici"
            style={json['homepage-rezervacije-modal-dugmici'].css || {}}
          >
            <CloseButton />

            <button
              id="homepage-rezervacije-modal-potvrdi"
              style={json['homepage-rezervacije-modal-potvrdi'].css || {}}
              onClick={async () => {
                if (reservationId) {
                  try {
                    await deleteReservation(reservationId);
                    toast.success('Uspjesno rezervisan termin');
                    setReservationId(null);
                    router.refresh();
                    
                  } catch (e) {
                    if (e instanceof Error) {
                      toast.error(e.message);
                    } else {
                      toast.error('Greška');
                    }
                  } finally {
                    close();
                  }
                }
              }}
            >
              {json['homepage-rezervacije-modal-potvrdi'].text}
            </button>
          </div>
        </div>
      </Modal.Window>
    </div>
  );
}
function NemaRezervacija({ json }: { json: Record<string, MojJSON> }) {
  return (
    <div id="homepage-rezervacije-nema" style={json['homepage-rezervacije-nema'].css || {}}>
      {json['homepage-rezervacije-nema'].text}
    </div>
  );
}
