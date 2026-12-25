import type { ChangeEvent, RefObject } from 'react';
import { Loader2, Upload } from 'lucide-react';
import LogoDropzone from './LogoDropzone';
import SelectedLogoFileCard from './SelectedLogoFileCard';

type Props = {
  savedLogoUrl: string | null;
  selectedFile: File | null;
  isUploading: boolean;
  fileInputRef: RefObject<HTMLInputElement | null>;
  openFilePicker: () => void;
  handleFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
  clearSelection: () => void;
  handleUpload: () => void;
};

function LogoUploadControls({
  savedLogoUrl,
  selectedFile,
  isUploading,
  fileInputRef,
  openFilePicker,
  handleFileChange,
  clearSelection,
  handleUpload,
}: Props) {
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <LogoDropzone
        fileInputRef={fileInputRef}
        isUploading={isUploading}
        hasSelection={Boolean(selectedFile)}
        savedLogoUrl={savedLogoUrl}
        openFilePicker={openFilePicker}
        handleFileChange={handleFileChange}
      />

      {selectedFile && (
        <SelectedLogoFileCard
          selectedFile={selectedFile}
          isUploading={isUploading}
          openFilePicker={openFilePicker}
          clearSelection={clearSelection}
        />
      )}

      <button
        type="button"
        onClick={handleUpload}
        disabled={!selectedFile || isUploading}
        aria-busy={isUploading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-(--restaurant-accent) px-5 py-3 text-sm font-semibold text-(--restaurant-accent-contrast) transition hover:bg-(--restaurant-accent-hover) active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--restaurant-accent) disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-(--restaurant-accent) disabled:active:scale-100"
      >
        {isUploading ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <Upload className="h-4 w-4" aria-hidden="true" />
        )}
        {isUploading ? 'Upload u toku...' : savedLogoUrl ? 'Sačuvaj novi logo' : 'Sačuvaj logo'}
      </button>

      <p className="text-xs leading-5 text-(--restaurant-text-muted)">
        Izmjene se primjenjuju tek nakon što sačuvate logo.
      </p>
    </div>
  );
}

export default LogoUploadControls;
