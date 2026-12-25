import type { ChangeEvent, RefObject } from 'react';
import { Upload } from 'lucide-react';

type Props = {
  fileInputRef: RefObject<HTMLInputElement | null>;
  isUploading: boolean;
  hasSelection: boolean;
  savedLogoUrl: string | null;
  openFilePicker: () => void;
  handleFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
};

function LogoDropzone({
  fileInputRef,
  isUploading,
  hasSelection,
  savedLogoUrl,
  openFilePicker,
  handleFileChange,
}: Props) {
  return (
    <>
      <input
        type="file"
        accept="image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp"
        className="sr-only"//nevidljiv input koji se aktivira preko ref-a i njigove funkcije click()
        ref={fileInputRef}
        onChange={handleFileChange}
        disabled={isUploading}
        tabIndex={-1}
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={openFilePicker}//funkcija koja poziva ref click funkciju
        disabled={isUploading}
        aria-describedby="site-logo-formats"
        className="group flex w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-(--restaurant-border) bg-(--restaurant-bg) px-5 py-7 text-center transition hover:border-(--restaurant-accent) hover:bg-(--restaurant-accent-soft) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--restaurant-accent) disabled:cursor-not-allowed disabled:border-(--restaurant-border) disabled:bg-(--restaurant-bg) disabled:opacity-60 sm:py-8"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-(--restaurant-border) bg-(--restaurant-surface) text-(--restaurant-accent) shadow-sm transition group-hover:border-(--restaurant-accent)">
          <Upload className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="mt-4 text-sm font-semibold text-(--restaurant-text)">
          {hasSelection
            ? 'Odaberite drugu sliku'
            : savedLogoUrl
              ? 'Promijenite logo'
              : 'Odaberite logo'}
        </span>
        <span
          id="site-logo-formats"
          className="mt-1.5 max-w-xs text-xs leading-5 text-(--restaurant-text-muted)"
        >
          Kliknite za odabir datoteke. PNG, JPG ili WebP, najviše 10 MB.
        </span>
      </button>
    </>
  );
}

export default LogoDropzone;
