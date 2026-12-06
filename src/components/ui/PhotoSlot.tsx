import Image from "next/image";

export type Tint = "lavender" | "sky" | "blush" | "butter";

/** Soft pastel washes, one per tint: used as image placeholders and plate backgrounds. */
export const TINTS: Record<Tint, { wash: string; ink: string }> = {
  lavender: {
    wash: "radial-gradient(90% 80% at 25% 15%, #f6f0ff 0%, transparent 60%), radial-gradient(80% 70% at 85% 90%, #dccdf6 0%, transparent 65%), #ebe2fa",
    ink: "#6a46b8",
  },
  sky: {
    wash: "radial-gradient(90% 80% at 75% 10%, #f3f8ff 0%, transparent 60%), radial-gradient(80% 70% at 10% 95%, #c9dcf6 0%, transparent 65%), #e1ecfa",
    ink: "#2f64b5",
  },
  blush: {
    wash: "radial-gradient(90% 80% at 20% 85%, #fff4e0 0%, transparent 60%), radial-gradient(80% 70% at 85% 10%, #f6cfdc 0%, transparent 65%), #f9e3ea",
    ink: "#a8436a",
  },
  butter: {
    wash: "radial-gradient(90% 80% at 80% 80%, #fffaf0 0%, transparent 60%), radial-gradient(80% 70% at 15% 15%, #f9e4b0 0%, transparent 65%), #fbf0d6",
    ink: "#8a6418",
  },
};

/**
 * A photo, or a quiet pastel frame until one is added.
 * Pass `src` from the content files (src/content); leave it null to show the frame.
 */
export function PhotoSlot({
  src,
  alt,
  label,
  tint = "lavender",
  className = "",
  sizes = "(min-width: 768px) 40vw, 90vw",
  priority = false,
  children,
}: {
  src?: string | null;
  alt: string;
  label?: string;
  tint?: Tint;
  className?: string;
  sizes?: string;
  priority?: boolean;
  children?: React.ReactNode;
}) {
  if (src) {
    return (
      <div className={`relative overflow-hidden bg-white/40 ${className}`}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-[50%_20%]" />
      </div>
    );
  }
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: TINTS[tint].wash }}
      role="img"
      aria-label={`${alt} (photo to be added)`}
    >
      {/* fine inner rule, like a mount around a print */}
      <span aria-hidden className="absolute inset-2.5 border border-white/70" />
      {children}
      {label && (
        <span aria-hidden className="caption absolute bottom-5 left-5 text-paper/70">
          {label}
        </span>
      )}
    </div>
  );
}
