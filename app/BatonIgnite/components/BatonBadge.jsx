import { BATON_SYSTEMS_URL } from "../data/event";

const VARIANT_CONFIG = {
  nav: {
    plateClass: "baton-plate baton-plate--nav",
    imgClass: "nv-collab-baton",
    imgStyle: undefined,
  },
  hero: {
    plateClass: "baton-plate baton-plate--hero",
    imgClass: undefined,
    imgStyle: { height: 42, width: "auto", display: "block" },
  },
  footer: {
    plateClass: "baton-plate baton-plate--footer",
    imgClass: undefined,
    imgStyle: { height: 28, width: "auto", display: "block" },
  },
};

export function BatonBadge({ variant = "hero", linked = true }) {
  const cfg = VARIANT_CONFIG[variant] || VARIANT_CONFIG.hero;
  const plate = (
    <span className={cfg.plateClass}>
      <img
        src="/assets/baton-ignite/baton-systems-logo.png"
        alt="Baton Systems"
        className={cfg.imgClass}
        style={cfg.imgStyle}
      />
    </span>
  );

  if (!linked) {
    return plate;
  }

  return (
    <a
      href={BATON_SYSTEMS_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Baton Systems website"
      style={{ display: "inline-flex", alignItems: "center" }}
    >
      {plate}
    </a>
  );
}
