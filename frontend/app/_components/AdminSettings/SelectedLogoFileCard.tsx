import { Image as ImageIcon, RefreshCw, X } from 'lucide-react';

type Props = {
  selectedFile: File;
  isUploading: boolean;
  openFilePicker: () => void;
  clearSelection: () => void;
};

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getFileTypeLabel(type: string) {
  if (type === 'image/png') return 'PNG';
  if (type === 'image/webp') return 'WebP';
  return 'JPG';
}

function SelectedLogoFileCard({
  selectedFile,
  isUploading,
  openFilePicker,
  clearSelection,
}: Props) {
  return (
    <div className="rounded-2xl border border-(--restaurant-border) bg-(--restaurant-surface-raised) p-4">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-(--restaurant-accent-soft) text-(--restaurant-accent)">
          <ImageIcon className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p
            className="truncate text-sm font-semibold text-(--restaurant-text)"
            title={selectedFile.name}
          >
            {selectedFile.name}
          </p>
          <p className="mt-0.5 text-xs text-(--restaurant-text-muted)">
            {formatFileSize(selectedFile.size)} · {getFileTypeLabel(selectedFile.type)}
          </p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-(--restaurant-border) pt-3">
        <button
          type="button"
          onClick={openFilePicker}
          disabled={isUploading}
          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-(--restaurant-text-muted) transition hover:bg-(--restaurant-accent-soft) hover:text-(--restaurant-accent) focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--restaurant-accent) disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          Promijeni
        </button>
        <button
          type="button"
          onClick={clearSelection}
          disabled={isUploading}
          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-(--restaurant-text-muted) transition hover:bg-(--restaurant-accent-soft) hover:text-(--restaurant-accent) focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--restaurant-accent) disabled:cursor-not-allowed disabled:opacity-50"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
          Ukloni
        </button>
      </div>
    </div>
  );
}

export default SelectedLogoFileCard;
