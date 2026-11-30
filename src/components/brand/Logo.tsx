import letters from "@/assets/brand/logo-letters.svg";
import shadow from "@/assets/brand/logo-shadow.svg";

type LogoProps = {
  className?: string;
  /** Accessible name; omit when the logo sits inside a labelled link. */
  label?: string;
};

/**
 * The Brunch logo (faithful trace of the supplied artwork).
 * Lettering takes `currentColor`; the offset shadow stays clay.
 * The SVGs are bundled imports, so their URLs include any basePath.
 */
export function Logo({ className = "", label }: LogoProps) {
  return (
    <span
      className={`logo-mask ${className}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <span className="logo-shadow" style={{ maskImage: `url("${shadow.src}")` }} />
      <span className="logo-letters" style={{ maskImage: `url("${letters.src}")` }} />
    </span>
  );
}
