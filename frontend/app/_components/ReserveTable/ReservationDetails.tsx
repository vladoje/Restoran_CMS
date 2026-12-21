import dayjs from 'dayjs';
import 'dayjs/locale/sr';

dayjs.locale('sr');
import { MojJSON, OpeningHour, SlobodanDan, Sto } from '@/app/_lib/Interfaces';
import { DatePickerInput, getTimeRange, TimeGrid } from '@mantine/dates';
import { Dispatch, SetStateAction } from 'react';
import { renderTemplate, tip } from '../PrezentacijaSale/PrezentacijaSale';

export function ReservationDetails({
  date,
  note,
  time,
  table,
  capacity,
  setDate,
  setNote,
  setTime,
  setCapacity,
  selectedTable,
  openingHour,
  specijalniDan,
  disableTime,
isEditing=false,
  json,
}: {
  date: string | null;
  note: string;
  time: string | null;
  table: number | null;
  capacity: number | null;
  setDate: Dispatch<SetStateAction<string | null>>;
  setNote: Dispatch<SetStateAction<string>>;
  setTime: Dispatch<SetStateAction<string | null>>;
  setCapacity: Dispatch<SetStateAction<number | null>>;
  selectedTable: Sto | undefined;
  openingHour: OpeningHour | undefined;
  specijalniDan: SlobodanDan | undefined;
  disableTime: string[];
  isEditing?:boolean;
  json?: Record<string, MojJSON>;
}) {
  const todayLocal = new Date();
  const year = todayLocal.getFullYear();
  const month = (todayLocal.getMonth() + 1).toString().padStart(2, '0');
  const day = todayLocal.getDate().toString().padStart(2, '0');
  const formattedDateManual = `${year}-${month}-${day}`;
const newJSON =json|| selectBrojGostijuJSON;

  return (
    <div id='res-detalji' style={newJSON['res-detalji'].css || {}}>
      <h2  id='naslov-detalji' style={newJSON['naslov-detalji'].css || {}}>{newJSON['naslov-detalji'].text}</h2>

      <div id='izabrani-sto' style={newJSON['izabrani-sto'].css || {}}>
        {table
          ? renderTemplate(newJSON['izabrani-sto'].text || '', {
              tableNumber: table,
              capacity: selectedTable?.capacity || 0,
            })
          : newJSON['bez-stola'].text}
      </div>
      

      <DatePickerInput
        disabled={isEditing}
        locale="sr"
        label={<p id="">Datum</p>}
        valueFormat="DD.MM.YYYY"
        minDate={formattedDateManual}
        placeholder="Izaberite datum"
        value={date}
        onChange={(d: string | null) => {
          if (d) {
            setDate(d);
            setTime(null);
          }
        }}
        />


      <div>
        <p id='vrijeme-label' style={newJSON['vrijeme-label'].css || {}}>{newJSON['vrijeme-label'].text}</p>
        <div className="w-full max-w-[calc(100vw-48px)] overflow-x-auto">
          {' '}
          {/* Dodato ograničenje širine */}
          {openingHour?.isOpen === false || specijalniDan?.isOpen === false ? (
            <div id='restoran-zatvoren' style={newJSON['restoran-zatvoren'].css || {}}>
              <span id='restoran-zatvoren-label1' style={newJSON['restoran-zatvoren-label1'].css || {}}>
                {newJSON['restoran-zatvoren-label1'].text}
              </span>
              <span id='restoran-zatvoren-label2' style={newJSON['restoran-zatvoren-label2'].css || {}}>
                {newJSON['restoran-zatvoren-label2'].text}
              </span>
            </div>
          ) : (
            <TimeGrid
              disabled={isEditing}
              data={getTimeRange({
                startTime: `${specijalniDan ? specijalniDan.start.slice(0, 4) : openingHour?.startTime}`,
                endTime: `${specijalniDan ? specijalniDan.end.slice(0, 4) : openingHour?.endTime}`,
                interval: '00:30',
              })}
              value={time}
              onChange={setTime}
              disableTime={[...disableTime]}
              allowDeselect

            />
          )}
        </div>
      </div>

      {table && (
        <div>
          <p id='broj-gostiju-label' style={newJSON['broj-gostiju-label'].css || {}}>
            {newJSON['broj-gostiju-label'].text}
          </p>
          <SelectBrojGostiju
            tableCapacity={selectedTable?.capacity || 4}
            state={capacity || selectedTable?.capacity || 4}
            setState={setCapacity}
            json={newJSON}
            isEditing={isEditing}
          />
        </div>
      )}
      <input type="hidden" value={capacity || ''} name="numberOfPeople" />

      <div>
        <p  id='poruka-label' style={newJSON['poruka-label'].css || {}}>{newJSON['poruka-label'].text}</p>
        <textarea
        id='poruka-text'
          // disabled={isEditing}
          style={newJSON['poruka-text'].css || {}}
          rows={3}
          placeholder={newJSON['poruka-text'].text}
          value={note || ''}
          onChange={(e) =>!isEditing&& setNote(e.target.value)}
        />
        <input type="hidden" value={note || ''} name="note" />
      </div>

      <button disabled={isEditing?false:(!table || !date || !time)} id='potvrdi' style={newJSON['potvrdi'].css || {}}>
        {newJSON['potvrdi'].text}
      </button>
    </div>
  );
}
export function SelectBrojGostiju({
  tableCapacity,
  state,
  isEditing=false,
  setState,
  json,
}: {
  tableCapacity: number;
  state: number;
  isEditing?: boolean;
  setState: Dispatch<SetStateAction<number | null>>;
  json?: Record<string, tip>;
}) {
  const lista = Array.from({ length: tableCapacity }, (_, i) => i + 1);
  const newJSON = json || selectBrojGostijuJSON;
  return (
    <select
    id='select-broj-gostiju'  
    // disabled={isEditing}
      value={state}
      onChange={(e) =>!isEditing&& setState?.(Number(e.target.value))}
      style={newJSON['select-broj-gostiju'].css || {}}
    >
      {lista.map((l) => (
        <option id='select-broj-gostiju-option' style={newJSON['select-broj-gostiju-option'].css || {}} key={l} value={l}>
          {l}
        </option>
      ))}
    </select>
  );
}
const selectBrojGostijuJSON :Record<string, tip> = {
  "select-broj-gostiju-option":{css:{}},
  'select-broj-gostiju': {
    css: {
      width: '100%',
      borderRadius: '0.75rem',
      borderWidth: '1px',
      backgroundColor: 'var(--restaurant-surface)',
      padding: '0.75rem',
      outline: '2px solid transparent',
      outlineOffset: '2px',
      boxShadow: '0 0 0 0px #fff, 0 0 0 calc(2px + 0px) rgba(123,41,55,0.35), 0 0 #0000',
    },
  },
  'res-detalji': {
    css: {
      backgroundColor: 'var(--restaurant-surface)',
      borderRadius: '1rem',
      boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
      padding: '1rem',
      gap: '1.25rem',
      display: 'flex',
      flexDirection: 'column',
    },
  },

  'naslov-detalji': {
    css: {
      fontSize: '1.125rem',
      fontWeight: '600',
    },
    text: 'Detalji rezervacije',
  },

  'izabrani-sto': {
    css: {
      padding: '0.75rem',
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
      border: '1px solid var(--restaurant-border)',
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
      fontWeight: '500',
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
      border: '1px solid var(--restaurant-border)',
      borderRadius: '0.5rem',
      padding: '0.5rem',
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
    },
    text: 'Potvrdite rezervaciju',
  },
};
export default ReservationDetails;
