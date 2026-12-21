import { CSSProperties } from "react";
import { CircleDot, Mail, ShieldCheck } from "lucide-react";
import { MojJSON } from "@/app/_lib/Interfaces";

export function PrivacyHeader({
  restaurantName,
  json,
}: {
  restaurantName: string;
  json: Record<string, MojJSON>;
  isEditing?: boolean;
}) {
  return (
    <header
      id="privacy-header"
      className="relative overflow-hidden rounded-3xl border border-[var(--restaurant-border)] bg-[var(--restaurant-surface)] p-6 shadow-sm sm:p-9"
      style={json["privacy-header"]?.css || {}}
    >
      <ShieldCheck
        aria-hidden="true"
        className="mb-5 h-7 w-7 text-[var(--restaurant-accent)]"
        strokeWidth={1.7}
      />
      <h1
        id="privacy-header-naslov"
        className="text-3xl font-semibold tracking-tight text-[var(--restaurant-text)] sm:text-4xl"
        style={json["privacy-header-naslov"]?.css || {}}
      >
        {json["privacy-header-naslov"]?.text}
      </h1>
      <p
        id="privacy-header-paragraf"
        className="mt-3 text-base leading-7 text-[var(--restaurant-text-muted)]"
        style={json["privacy-header-paragraf"]?.css || {}}
      >
        {json["privacy-header-paragraf"]?.text}{" "}
        <span
          id="privacy-header-paragraf-restoran"
          className="font-semibold text-[var(--restaurant-text)]"
          style={json["privacy-header-paragraf-restoran"]?.css || {}}
        >
          {restaurantName}
        </span>
      </p>
    </header>
  );
}

export function PrivacySection({
  title,
  bodyText,
  titleStyle,
  bodyStyle,
  sectionStyle,
  headerStyle,
  circleStyle,
}: {
  title?: string;
  bodyText?: string;
  titleStyle?: CSSProperties;
  bodyStyle?: CSSProperties;
  sectionStyle?: CSSProperties;
  headerStyle?: CSSProperties;
  circleStyle?: CSSProperties;
  isEditing?: boolean;
}) {
  return (
    <section
      id="privacy-body-section"
      className="rounded-2xl border border-[var(--restaurant-border)] bg-[var(--restaurant-surface)] p-5 shadow-sm sm:p-7"
      style={sectionStyle || {}}
    >
      <div
        id="privacy-body-section-header"
        className="flex items-start gap-3"
        style={headerStyle || {}}
      >
        <CircleDot
          aria-hidden="true"
          className="mt-1 h-4 w-4 shrink-0 text-[var(--restaurant-accent)]"
          strokeWidth={1.8}
          style={circleStyle || {}}
        />
        <h2
          id="privacy-body-section-header-naslov"
          className="text-lg font-semibold leading-7 text-[var(--restaurant-text)]"
          style={titleStyle || {}}
        >
          {title}
        </h2>
      </div>
      <p
        id="privacy-body-section-body"
        className="mt-3 whitespace-pre-line text-base leading-7 text-[var(--restaurant-text-muted)]"
        style={bodyStyle || {}}
      >
        {bodyText}
      </p>
    </section>
  );
}

export function PrivacyContactInfo({
  restaurantEmail,
  json,
}: {
  restaurantEmail: string;
  json: Record<string, MojJSON>;
  isEditing?: boolean;
}) {
  return (
    <div
      id="privacy-info"
      className="flex items-start gap-3 rounded-2xl border border-[var(--restaurant-border)] bg-[var(--restaurant-bg-muted)] p-5 text-sm leading-6 text-[var(--restaurant-text-muted)] sm:p-6"
      style={json["privacy-info"]?.css || {}}
    >
      <Mail
        aria-hidden="true"
        className="mt-1 h-5 w-5 shrink-0 text-[var(--restaurant-accent)]"
        strokeWidth={1.8}
        style={json["privacy-info-koverta"]?.css || {}}
      />
      <div
        id="privacy-info-div"
        className="min-w-0 space-y-2"
        style={json["privacy-info-div"]?.css || {}}
      >
        <p id="privacy-info-div-paragraf">
          {json["privacy-info-div-paragraf"]?.text}{" "}
          <span
            id="privacy-info-div-paragraf-span"
            className="font-semibold text-[var(--restaurant-text)]"
            style={json["privacy-info-div-paragraf-span"]?.css || {}}
          >
            {json["privacy-info-div-paragraf-span"]?.text}
          </span>
        </p>
        <p id="privacy-info-div-paragraf2">
          {json["privacy-info-div-paragraf2"]?.text}{" "}
          <a
            id="privacy-info-div-paragraf2-anchor"
            href={`mailto:${restaurantEmail}`}
            className="break-all font-semibold text-[var(--restaurant-accent)] underline decoration-[var(--restaurant-accent)]/40 underline-offset-4 hover:decoration-[var(--restaurant-accent)] focus-visible:rounded-sm"
            style={json["privacy-info-div-paragraf2-anchor"]?.css || {}}
          >
            {json["privacy-info-div-paragraf2-anchor"]?.text}
          </a>
        </p>
      </div>
    </div>
  );
}
