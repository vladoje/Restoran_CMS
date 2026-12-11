"use client"
import PrezentacijaSale from '@/app/_components/PrezentacijaSale/PrezentacijaSale';

import { MojJSON, Rezervacija, Sala, Sto } from '@/app/_lib/Interfaces';
import { useRouter } from 'next/navigation';
import Modal from '../../Modal';
import { useState } from 'react';
import { CloseButton } from '../Profile/ProfileActions';
import { deleteReservation } from '@/app/_lib/updateDeletereservation';
import toast from 'react-hot-toast';


export default function ReservationsReservationCard({
  json,
  i,
  datum,
  start,
  res,
  isPast,
  table,
  allTables,
  sala,
  slug,
  isEditing = false,
}: {
  json: Record<string, MojJSON>;
  i: number;
  datum: string;
  start: string;
  res: Rezervacija;
  isPast: boolean;
  table?: Sto;
  allTables: Sto[];
  sala: Sala;
  isEditing?: boolean;
  slug:string;

}) {
  const router = useRouter();
    const [reservationId, setReservationId] = useState<number | null>(null);
  return (
    <div
      id="reservationList-res-card"
      style={{
        ...(json['reservationList-res-card']?.css || {}),
        width: '100%',
        maxWidth: '100%',
        minWidth: 0,
        boxSizing: 'border-box',
      }}
    >
      <div
        id="reservationList-res-information-poravnanje"
        style={{
          ...(json['reservationList-res-information-poravnanje']?.css || {}),
          minWidth: 0,
          maxWidth: '100%',
          flex: '1 1 auto',
        }}
      >
        <div
          id="reservationList-res-datum-start"
          style={{
            ...(json['reservationList-res-datum-start']?.css || {}),
            minWidth: 0,
            maxWidth: '100%',
          }}
        >
          <span id="reservationList-res-datum" style={json['reservationList-res-datum']?.css || {}}>
            {datum}
          </span>

          <span id="reservationList-res-tacka" style={json['reservationList-res-tacka']?.css || {}}>
            {json['reservationList-res-tacka']?.text}
          </span>

          <span id="reservationList-res-start" style={json['reservationList-res-start']?.css || {}}>
            {start}
          </span>

          <span id="reservationList-res-tacka" style={json['reservationList-res-tacka']?.css || {}}>
            {json['reservationList-res-tacka']?.text}
          </span>

          <span id="reservationList-res-gost" style={json['reservationList-res-gost']?.css || {}}>
            {res.numberOfPeople} {res.numberOfPeople > 1 ? 'gosta' : 'gost'}
          </span>

          <span
            id={isPast ? 'reservationList-res-status-past' : 'reservationList-res-status-new'}
            style={
              isPast
                ? json['reservationList-res-status-past']?.css || {}
                : json['reservationList-res-status-new']?.css || {}
            }
          >
            {isPast
              ? json['reservationList-res-status-past']?.text
              : json['reservationList-res-status-new']?.text}
          </span>
        </div>

        <div id="reservationList-res-sto" style={json['reservationList-res-sto']?.css || {}}>
          Sto {table?.tableNumber ?? '—'}
        </div>

        {!isPast && (
          <div
            id="reservationList-brzeAkcije"
            style={json['reservationList-brzeAkcije']?.css || {}}
          >
            <button
              disabled={isEditing}
              onClick={()=>!isEditing&&router.push(`/${slug}/editReservation?res=${res.reservationId}`)}
              id="reservationList-res-izmjeni"
              style={json['reservationList-res-izmjeni']?.css || {}}
              className={isEditing ? `cursor-default` : `cursor-pointer`}
            >
              {json['reservationList-res-izmjeni']?.text}
            </button>
          <Modal.Open   opens={isEditing?"":"otkazi"}>

            <button
              disabled={isEditing}
              id="reservationList-res-otkazi"
              style={json['reservationList-res-otkazi']?.css || {}}
              className={isEditing ? `cursor-default` : `cursor-pointer`}
               onClick={() => setReservationId(res.reservationId)}
              >
              {json['reservationList-res-otkazi']?.text}
            </button>
              </Modal.Open>
          </div>
        )}
      </div>

      <div
        id="reservationList-res-sala"
        style={{
          ...(json['reservationList-res-sala']?.css || {}),
          flexShrink: 0,
        }}
      >
        <PrezentacijaSale
          stolovi={allTables}
          sala={sala}
          json={json}
          x={60}
          y={60}
          i={i}
          tId={res.tableId}
        />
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
