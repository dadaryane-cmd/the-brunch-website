type LogoProps = {
  className?: string;
  /** Accessible name; omit when the logo sits inside a labelled link. */
  label?: string;
};

/**
 * The Brunch logo (faithful trace of the supplied artwork).
 * Lettering takes `currentColor`; the offset shadow stays clay.
 */
export function Logo({ className = "", label }: LogoProps) {
  return (
    <span
      className={`logo-mask ${className}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <span className="logo-shadow" />
      <span className="logo-letters" />
    </span>
  );
}
