import Image from "next/image";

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
      />
    );
  }

  if (!showFallback) return null;

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-md bg-[var(--restaurant-accent)] font-semibold text-[var(--restaurant-accent-contrast)] ${fallbackClassName} ${className}`}
    >
      {fallbackText}
    </span>
  );
}
