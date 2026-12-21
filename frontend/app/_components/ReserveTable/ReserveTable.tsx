'use client';

import PrezentacijaSale from '../PrezentacijaSale/PrezentacijaSale';
import { useEffect, useRef } from 'react';
import {
  OpeningHour,
  Restoran,
  Rezervacija,
  Sala,
  SlobodanDan,
  Sto,
  User,
} from '../../_lib/Interfaces';
import { useCanvasSize } from './useCanvasSize';
import { useDisableTime, useOpeningHour } from './useDisableTime';
import ReservationDetails from './ReservationDetails';
import { MojJSON } from '@/app/_components/User/UserReservations/ReservationList';
import { useFormInputValues } from '@/app/_components/ReserveTable/useFormInputValues';
import { RezervacijaPopunjena } from '@/app/_lib/getRezervacije';

type ReserveTableProps = {
  sala: Sala | null;
  json?: Record<string, MojJSON>;
  isEditing?: boolean;
  preset?: string;
  allTables: Sto[];
  user: User;
  rezervacije: Rezervacija[];
  restoran: Restoran | null;
  isAdmin?: boolean;
  specialDates: SlobodanDan[];
  openingHours: OpeningHour[];
  editData?: RezervacijaPopunjena;
};

function ReserveTable(props: ReserveTableProps) {
  if (!props.restoran || !props.sala) {
    return (
      <div
        role="alert"
        className="rounded-2xl border border-[var(--restaurant-border)] bg-[var(--restaurant-surface)] p-5 text-sm text-[var(--restaurant-text-muted)]"
      >
        Podaci restorana i sale za rezervaciju nisu dostupni.
      </div>
    );
  }

  return <ReserveTableForm {...props} restoran={props.restoran} sala={props.sala} />;
}

function ReserveTableForm({
  sala,
  json,
  isEditing = false,
  allTables,
  user,
  restoran,
  rezervacije,
  isAdmin = false,
  specialDates,
  openingHours,
  preset,
  editData,
}: Omit<ReserveTableProps, "restoran" | "sala"> & {
  restoran: Restoran;
  sala: Sala;
}) {
  const {
    date,
    setDate,
    time,
    setTime,
    table,
    setTable,
    tableId,
    setTableId,
    capacity,
    setCapacity,
    note,
    setNote,
    RezervisiTerminFormCall,
    editTerminFormCall
  } = useFormInputValues(isAdmin, restoran,editData);

  const selectedTable = preset ? allTables.at(0) : allTables.find((t) => t.tableId === tableId);

  useEffect(() => {
if( preset==="admin"||preset==="user")return
    
    if (preset) {
      setTable?.(selectedTable?.tableNumber ?? null);
      setTableId?.(selectedTable?.tableId ?? null);
      setCapacity?.(selectedTable?.capacity ?? null);
      setTime?.(null);
    }  else {
      if(!editData){
        setTable?.(null);
        setTableId?.(null);
        setCapacity?.(null);
        setTime?.(null);
      }
      // console.log(editData);
      
    }
  }, [preset, selectedTable, setTable, setTableId, setCapacity, setTime,editData]);

  // responsive size for sala
  const parentRef = useRef<HTMLDivElement>(null);

  const canvasSize = useCanvasSize(parentRef);

  const disableTime = useDisableTime(rezervacije, restoran, date, tableId,editData);

  const { specijalniDan, openingHour } = useOpeningHour(specialDates, openingHours, date);
  const newJSON = json || reserveTableJSON;
  
  
  return (
    <form onSubmit={(e)=>{
      e.preventDefault()
      return !isEditing&&(editData?editTerminFormCall(e,editData.reservationId):RezervisiTerminFormCall(e))}
      }>
      <div id="reserve-table" style={newJSON['reserve-table'].css || {}}>
        {/* GRID */}
        <div id="reserve-table-grid" style={newJSON['reserve-table-grid'].css || {}}>
          {/* LEFT */}
          <div id='reserve-table-odaberi-sto' style={newJSON['reserve-table-odaberi-sto'].css || {}}>
            <h2
              id="reserve-table-odaberi-sto-naslov"
              style={newJSON['reserve-table-odaberi-sto-naslov'].css || {}}
            >
              {newJSON['reserve-table-odaberi-sto-naslov'].text}
            </h2>
            <input type="hidden" value={tableId || ''} name="tableId" />
            <div className="w-full flex justify-center" ref={parentRef}>
              <PrezentacijaSale
              json={newJSON}
                preset={preset}
                isEditing={isEditing}
                sala={sala}
                stolovi={allTables}
                x={canvasSize}
                y={canvasSize}
                i={1}
                tId={tableId}
                setTable={setTable}
                setTableId={setTableId}
                setCapacity={setCapacity}
                setTime={setTime}
              />
            </div>
          </div>

          {/* RIGHT */}
          <div>
            <ReservationDetails
            json={newJSON}
              date={date}
              note={note}
              time={time}
              table={table}
              capacity={capacity}
              setDate={setDate}
              setNote={setNote}
              setTime={setTime}
              setCapacity={setCapacity}
              selectedTable={selectedTable}
              openingHour={openingHour}
              specijalniDan={specijalniDan}
              disableTime={disableTime}
              isEditing={isEditing}
            />
          </div>
        </div>

        <input type="hidden" value={user.userId || ''} name="userId" />
        <input type="hidden" value={sala.restoranId || ''} name="restoranId" />
        <input type="hidden" value={date || ''} name="date" />
        <input type="hidden" value={time || ''} name="time" />
        <input type="hidden" value={restoran.buffer || ''} name="buffer" />
        <input type="hidden" value={restoran.trajanjeRezervacije} name="durration" />
      </div>
    </form>
  );
}
const reserveTableJSON = {
  'reserve-table': {
      css: {
        marginLeft: 'auto',
        marginRight: 'auto',
        paddingLeft: '1rem',
        paddingRight: '1rem',
        paddingTop: '1.5rem',
        paddingBottom: '1.5rem',
        minHeight: '100vh',
        maxWidth: '80rem',
      },
    },
    'reserve-table-grid': {
      css: {
        gap: '1.5rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(1, minmax(0, 1fr))',
      },
    },
    'reserve-table-odaberi-sto': {
      css: {
        overflow: 'hidden',
        borderRadius: '1rem',
        paddingTop: '1rem',
        paddingRight: '1rem',
        paddingBottom: '1rem',
        paddingLeft: '1rem',
      },
    },
    'reserve-table-odaberi-sto-naslov': {
      text: 'Odaberi sto',
      css: {
        marginBottom: '1rem',
        fontSize: '1.125rem',
        lineHeight: '1.75rem',
        fontWeight: 'bold',
      },
    },
    'prezentacija-sale-sala': {
      css: {
        backgroundColor: 'var(--restaurant-bg)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'var(--restaurant-border)',
        overflow: 'hidden',
        boxSizing: 'border-box',
        flexShrink: '0',
        caretColor: 'rgba(0 ,0 ,0 , 0)',
        position: 'relative',
        marginLeft: 'auto',
        marginRight: 'auto',
        borderRadius: '0.75rem',
      },
    },
    'prezentacija-sale-sto-reserved': {
      text: 'Sto {tableNumber} ({capacity} mjesta)',
      css: {
        transform: 'translate(0, 0) rotate(0) skewX(0) skewY(0) scaleX(1.05) scaleY(1.05)',
        cursor: 'pointer',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '0.5rem',
        fontSize: '0.75rem',
        lineHeight: '1rem',
        fontWeight: 'bold',
        transitionProperty: 'all',
        transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
        transitionDuration: '150ms',
                      backgroundColor: 'var(--status-success-600)',
              color: '#ffffff',
              boxShadow: '0 0 0 2px color-mix(in srgb, var(--status-success-600) 30%, transparent)',
      },
    },
    'prezentacija-sale-sto-not-reserved': {
      css: {
        cursor: 'pointer',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '0.5rem',
        borderWidth: '1px',
        fontSize: '0.75rem',
        lineHeight: '1rem',
        fontWeight: 'bold',
        transitionProperty: 'all',
        transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
        transitionDuration: '150ms',
        transform: 'translate(0, 0) rotate(0) skewX(0) skewY(0) scaleX(1.05) scaleY(1.05)',
        backgroundColor: 'var(--restaurant-bg-muted)',
              color: 'var(--restaurant-text-muted)',
              opacity: "0.6",
      },
    },
      "select-broj-gostiju-option":{css:{}},
    'select-broj-gostiju': {
      css: {
        width: '100%',
        borderRadius: '0.75rem',
        borderWidth: '1px',
        backgroundColor: 'var(--restaurant-surface)',
        paddingTop: '0.75rem',
        paddingRight: '0.75rem',
        paddingBottom: '0.75rem',
        paddingLeft: '0.75rem',
        outline: '2px solid rgba(0 ,0 ,0 , 0)',
        outlineOffset: '2px',
        boxShadow: '0 0 0 0px rgba(255, 255, 255, 1), 0 0 0 calc(2px + 0px) rgba(59, 130, 246, 0.5), 0 0 0 0px rgba(0, 0, 0, 0)',
      },
    },
    'res-detalji': {
      css: {
        backgroundColor: 'var(--restaurant-surface)',
        borderRadius: '1rem',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
        paddingTop: '1rem',
        paddingRight: '1rem',
        paddingBottom: '1rem',
        paddingLeft: '1rem',
        gap: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
      },
    },

    'naslov-detalji': {
      css: {
        fontSize: '1.125rem',
        fontWeight: 'bold',
      },
      text: 'Detalji rezervacije',
    },

    'izabrani-sto': {
      css: {
        paddingTop: '0.75rem',
        paddingRight: '0.75rem',
        paddingBottom: '0.75rem',
        paddingLeft: '0.75rem',
        backgroundColor: 'var(--restaurant-bg-muted)',
        borderRadius: '0.5rem',
        fontSize: '0.875rem',
      },
      text: 'Sto {tableNumber} (kapacitet {capacity})',
    },

    'bez-stola': {
      text: 'Niste izabrali sto',
    },

    'vrijeme-label': {
      css: {
        fontSize: '0.875rem',
        color: 'var(--restaurant-text-muted)',
        marginBottom: '0.5rem',
      },
      text: 'Vrijeme',
    },

    'restoran-zatvoren': {
      css: {
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '0.75rem',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'var(--restaurant-border)',
        backgroundColor: 'var(--restaurant-bg)',
        paddingTop: '2.5rem',
        paddingBottom: '2.5rem',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
      },
    },

    'restoran-zatvoren-label1': {
      css: {
        fontSize: '0.875rem',
        fontWeight: 'bold',
        color: 'var(--restaurant-text-muted)',
      },
      text: 'Nije dostupno za rezervacije',
    },

    'restoran-zatvoren-label2': {
      css: {
        marginTop: '0.25rem',
        fontSize: '0.75rem',
        color: 'var(--restaurant-text-muted)',
      },
      text: 'Restoran je zatvoren ovaj dan',
    },

    'broj-gostiju-label': {
      css: {
        fontSize: '0.875rem',
        color: 'var(--restaurant-text-muted)',
        marginBottom: '0.5rem',
      },
      text: 'Broj gostiju',
    },

    'poruka-label': {
      css: {
        fontSize: '0.875rem',
        color: 'var(--restaurant-text-muted)',
        marginBottom: '0.5rem',
      },
      text: 'Poruka restoranu',
    },

    'poruka-text': {
      css: {
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'var(--restaurant-border)',
        borderRadius: '0.5rem',
        paddingTop: '0.5rem',
        paddingRight: '0.5rem',
        paddingBottom: '0.5rem',
        paddingLeft: '0.5rem',
        width: '100%',
        resize: 'none',
      },
      text: 'Specijalni zahtjevi...',
    },

    potvrdi: {
      css: {
        marginTop: '0.5rem',
        backgroundColor: 'var(--restaurant-accent)',
        color: 'var(--restaurant-accent-contrast)',
        paddingTop: '0.75rem',
        paddingBottom: '0.75rem',
        borderRadius: '0.75rem',
        width: '100%',
      },
      text: 'Potvrdite rezervaciju',
    },
};
export default ReserveTable;
