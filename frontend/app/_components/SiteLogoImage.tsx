import Image from "next/image";
import { MojJSON } from "../_lib/Interfaces";

type Props = {
  src: string | null | undefined;
  alt: string;
  width: number;
  height: number;
  className?: string;
  fallbackClassName?: string;
  fallbackText?: string;
  showFallback?: boolean;
};

export default function SiteLogoImage({
  src,
  alt,
  width,
  height,
  className = "",
  fallbackClassName = "",
  fallbackText = "R",
  showFallback = true,
}: Props) {
  const imageSrc = src?.trim();

  if (imageSrc) {
    return (
      <Image
        src={imageSrc}
        alt={alt}
        width={width}
        height={height}
        className={className}
        style={{ width: `${width}px`, height: `${height}px` }}
      />
    );
  }

  if (!showFallback) return null;

  return (//ovo generise slovo R genericni logo
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-md bg-(--restaurant-accent) font-semibold text-(--restaurant-accent-contrast) ${fallbackClassName} ${className}`}
    >
      {fallbackText}
    </span>
  );
}
export function HeaderLogoInsides({
  json,
  logoUrl,
  hasLogo,
}: {
  json: Record<string, MojJSON>;
  logoUrl?: string;
  hasLogo: boolean;
}) {
  return( <>
  <div id="header-logo-logo" style={json['header-logo-logo'].css || {}}>
    <SiteLogoImage
      src={logoUrl}
      alt=""
      width={40}
      height={40}
      className="h-full w-full object-contain"
      fallbackClassName="h-full w-full"
      fallbackText={json['header-logo-naslov']?.text?.trim().charAt(0) || "R"}
      showFallback={hasLogo}
    />
  </div>

  <span
    id="header-logo-naslov"
    className="truncate font-bold text-base leading-tight"
    style={json['header-logo-naslov'].css || {}}
  >
            {json['header-logo-naslov'].text}
          </span>
  </>)
}
