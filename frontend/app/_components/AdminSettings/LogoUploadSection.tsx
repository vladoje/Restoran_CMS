'use client';

import LogoPreview from './LogoPreview';
import LogoUploadControls from './LogoUploadControls';
import { useLogoUpload } from './useLogoUpload';

function LogoUploadSection({ initialLogoUrl }: { initialLogoUrl?: string | null }) {
  const logoUpload = useLogoUpload(initialLogoUrl);

  return (
    <section
      className="mx-auto w-full max-w-4xl rounded-3xl border border-(--restaurant-border) bg-(--restaurant-surface) p-5 shadow-sm sm:p-8"
    >
      <header className="border-b border-(--restaurant-border) pb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-(--restaurant-secondary)">
          Vizualni identitet
        </p>
        <h2
          id="site-logo-heading"
          className="mt-2 text-2xl font-semibold tracking-tight text-(--restaurant-text)"
        >
          Logo sajta
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-(--restaurant-text-muted)">
          Dodajte ili zamijenite logo koji predstavlja vaš restoran na stranici.
        </p>
      </header>

      <div className="mt-6 grid gap-6 md:grid-cols-2 md:items-start">
        <LogoPreview
          displayUrl={logoUpload.displayUrl}
          hasSelection={logoUpload.hasSelection}
          savedLogoUrl={logoUpload.savedLogoUrl}
        />
        <LogoUploadControls
          savedLogoUrl={logoUpload.savedLogoUrl}
          selectedFile={logoUpload.selectedFile}
          isUploading={logoUpload.isUploading}
          fileInputRef={logoUpload.fileInputRef}
          openFilePicker={logoUpload.openFilePicker}
          handleFileChange={logoUpload.handleFileChange}
          clearSelection={logoUpload.clearSelection}
          handleUpload={logoUpload.handleUpload}
        />
      </div>
    </section>
  );
}

export default LogoUploadSection;
