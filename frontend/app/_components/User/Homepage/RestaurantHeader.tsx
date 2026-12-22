import { MojJSON } from '@/app/_lib/Interfaces';
import { UtensilsCrossed } from 'lucide-react';

export default function RestaurantHeader({ json }: {json:Record<string, MojJSON>}) {
  return (
    <div
      id="homepage-header"
      style={{
        backgroundColor: 'var(--restaurant-bg-muted)',
        borderColor: 'var(--restaurant-border)',
        ...json['homepage-header'].css,
      }}
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
        <div className="min-w-0 flex-1">
          <h1 id="homepage-header-naslov" style={json['homepage-header-naslov'].css || {}}>
            {json['homepage-header-naslov'].text}
          </h1>
          <p id="homepage-header-text" style={json['homepage-header-text'].css || {}}>
            {json['homepage-header-text'].text}
          </p>
          <div
            id="homepage-header-information"
            className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6"
            style={json['homepage-header-information'].css || {}}
          >
            <div id="homepage-header-information-address">
              {json['homepage-header-information-address'].text}
            </div>
            <div id="homepage-header-information-phone">
              {json['homepage-header-information-phone'].text}
            </div>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="flex aspect-[16/7] w-full shrink-0 items-center justify-center rounded-2xl border border-[var(--restaurant-border)] bg-[var(--restaurant-surface)] text-[var(--restaurant-secondary)] sm:aspect-square sm:h-32 sm:w-32"
        >
          <UtensilsCrossed className="h-7 w-7" strokeWidth={1.5} />
        </div>
        {/* Ovo leti kada skontam kako logo-i rade */}
      </div>
    </div>
  );
}