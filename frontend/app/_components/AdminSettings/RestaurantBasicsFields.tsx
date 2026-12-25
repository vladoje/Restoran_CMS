import type { Dispatch, SetStateAction } from 'react';
import Input from '../Input';

type Props = {
  name: string;
  setName: Dispatch<SetStateAction<string>>;
  phone: string;
  setPhone: Dispatch<SetStateAction<string>>;
  address: string;
  setAddress: Dispatch<SetStateAction<string>>;
  slug: string;
  setSlug: Dispatch<SetStateAction<string>>;
};

function RestaurantBasicsFields({
  name,
  setName,
  phone,
  setPhone,
  address,
  setAddress,
  slug,
  setSlug,
}: Props) {
  return (
    <fieldset className="space-y-5">
      <legend className="mb-1 text-lg font-semibold text-(--restaurant-text)">
        Osnovni podaci
      </legend>
      <div className="grid gap-5 md:grid-cols-2">
        <Input label="Naziv restorana" value={name} setValue={setName} />
        <Input label="Broj telefona" value={phone} setValue={setPhone} />
        <div className="md:col-span-2">
          <Input label="Adresa restorana" value={address} setValue={setAddress} />
        </div>
        <div className="md:col-span-2">
          <Input
            label="Slug (URL ime restorana)"
            value={slug}
            setValue={setSlug}
            placeholder="ime-restorana"
          />
          <p className="mt-2 text-sm text-(--restaurant-text-muted)">
            Koristi se u linku vaše stranice, na primjer{' '}
            <span className="font-medium text-(--restaurant-text)">/ime-restorana</span>.
          </p>
        </div>
      </div>
    </fieldset>
  );
}

export default RestaurantBasicsFields;
