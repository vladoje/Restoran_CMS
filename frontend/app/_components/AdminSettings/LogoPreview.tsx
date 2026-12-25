import Image from 'next/image';
import { Check, Image as ImageIcon } from 'lucide-react';

type Props = {
  displayUrl: string | null;
  hasSelection: boolean;
  savedLogoUrl: string | null;
};

function LogoPreview({ displayUrl, hasSelection, savedLogoUrl }: Props) {
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-(--restaurant-text-muted)">
          {hasSelection ? 'Pregled novog loga' : savedLogoUrl ? 'Trenutni logo' : 'Logo sajta'}
        </p>
        {hasSelection ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-(--restaurant-accent-soft) px-2.5 py-1 text-[11px] font-semibold text-(--restaurant-accent)">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
            Novi odabir
          </span>
        ) : savedLogoUrl ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-(--status-success-50) px-2.5 py-1 text-[11px] font-semibold text-(--status-success-700)">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            Sačuvano
          </span>
        ) : null}
      </div>

      <div className="flex min-h-60 items-center justify-center overflow-hidden rounded-2xl border border-(--restaurant-border) bg-(--restaurant-bg) p-6 sm:min-h-64">
        {displayUrl ? (
          <Image
            src={displayUrl}
            alt={hasSelection ? 'Pregled odabranog loga' : 'Trenutni logo sajta'}
            width={448}
            height={208}
            unoptimized
            className="h-auto max-h-44 w-auto max-w-full rounded-xl object-contain shadow-sm sm:max-h-52"
          />
        ) : (
          <div className="flex max-w-xs flex-col items-center text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-(--restaurant-border) bg-(--restaurant-surface) text-(--restaurant-text-muted) shadow-sm">
              <ImageIcon className="h-6 w-6" aria-hidden="true" />
            </span>
            <p className="mt-4 text-sm font-semibold text-(--restaurant-text)">
              Logo još nije dodat
            </p>
            <p className="mt-1 text-xs leading-5 text-(--restaurant-text-muted)">
              Odaberite sliku i ona će se prikazati ovdje prije uploada.
            </p>
          </div>
        )}
      </div>

      <p className="text-xs leading-5 text-(--restaurant-text-muted)">
        Preporučeni format je PNG ili WebP s prozirnom pozadinom.
      </p>
    </div>
  );
}

export default LogoPreview;
