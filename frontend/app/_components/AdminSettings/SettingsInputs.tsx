'use client';

import { Restoran } from '../../_lib/Interfaces';
import LogoUploadSection from './LogoUploadSection';
import SettingsForm from './SettingsForm';

function SettingsInputs({ restoran, logoUrl }: { restoran: Restoran; logoUrl?: string | null }) {
  return (
    <>
      <LogoUploadSection initialLogoUrl={logoUrl} />
      <SettingsForm restoran={restoran} />
    </>
  );
}

export default SettingsInputs;
