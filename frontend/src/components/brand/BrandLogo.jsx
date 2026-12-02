import { cn } from "@/lib/utils";

/**
 * The BITS lockup — Business IT Services.
 *
 * Set in type (inline SVG) rather than shipped as artwork, so it is sharp at
 * any size, takes `currentColor` from whichever zone it sits in, and needs no
 * per-zone filter. The orange square is the brand accent.
 *
 * The frame keeps the 1200:469 ratio the previous raster logo used, so every
 * call site (the navbar sizes it by height, the footer by width) lays out
 * exactly as before.
 *
 *   nav     "BITS" + signal square
 *   footer  "BITS" + signal square + "BUSINESS IT SERVICES" underneath
 */
const FRAME = "1200/469";
const FONT = '"Archivo Variable", "Archivo", "Helvetica Neue", Helvetica, Arial, sans-serif';
const MONO = '"JetBrains Mono Variable", "JetBrains Mono", ui-monospace, monospace';

/**
 * @param {object} props
 * @param {"nav" | "footer"} [props.asset]  which cut of the lockup to draw
 * @param {string} [props.alt]              omit or pass "" to mark it decorative
 * @param {string} [props.className]        sizes the lockup — height *or* width
 */
export default function BrandLogo({ asset = "footer", alt, className, ...rest }) {
  const decorative = !alt;
  const withTagline = asset === "footer";

  return (
    <span
      {...rest}
      className={cn("relative block", className)}
      style={{ aspectRatio: FRAME, ...rest.style }}
    >
      <svg
        viewBox="0 0 1200 469"
        className="absolute inset-0 block h-full w-full"
        role={decorative ? undefined : "img"}
        aria-hidden={decorative || undefined}
        aria-label={decorative ? undefined : alt}
        preserveAspectRatio="xMinYMid meet"
      >
        {withTagline ? (
          <>
            <text
              x="0"
              y="300"
              textLength="1010"
              lengthAdjust="spacingAndGlyphs"
              fill="currentColor"
              style={{ fontFamily: FONT, fontWeight: 800, fontSize: 340, fontStretch: "112%" }}
            >
              BITS
            </text>
            <rect x="1060" y="226" width="74" height="74" fill="var(--color-orange)" />
            <text
              x="4"
              y="436"
              textLength="1130"
              lengthAdjust="spacing"
              fill="currentColor"
              fillOpacity="0.72"
              style={{ fontFamily: MONO, fontWeight: 500, fontSize: 64 }}
            >
              BUSINESS IT SERVICES
            </text>
          </>
        ) : (
          <>
            <text
              x="0"
              y="388"
              textLength="1010"
              lengthAdjust="spacingAndGlyphs"
              fill="currentColor"
              style={{ fontFamily: FONT, fontWeight: 800, fontSize: 440, fontStretch: "112%" }}
            >
              BITS
            </text>
            <rect x="1062" y="294" width="94" height="94" fill="var(--color-orange)" />
          </>
        )}
      </svg>
    </span>
  );
}
