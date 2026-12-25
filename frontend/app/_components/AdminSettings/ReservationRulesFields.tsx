import type { Dispatch, SetStateAction } from 'react';
import { InputNumber } from '../Input';

type Props = {
  buffer: number;
  setBuffer: Dispatch<SetStateAction<number>>;
  trajanjeRezervacije: number;
  setTrajanjeRezervacije: Dispatch<SetStateAction<number>>;
};

function ReservationRulesFields({
  buffer,
  setBuffer,
  trajanjeRezervacije,
  setTrajanjeRezervacije,
}: Props) {
  return (
    <fieldset className="space-y-5 border-t border-(--restaurant-border) pt-6">
      <legend className="mb-1 text-lg font-semibold text-(--restaurant-text)">
        Pravila rezervacija
      </legend>
      <div className="grid gap-5 md:grid-cols-2">
        <InputNumber label="Razmak između rezervacija (min)" value={buffer} setValue={setBuffer} />
        <InputNumber
          label="Trajanje rezervacije (min)"
          value={trajanjeRezervacije}
          setValue={setTrajanjeRezervacije}
        />
      </div>
    </fieldset>
  );
}

export default ReservationRulesFields;
