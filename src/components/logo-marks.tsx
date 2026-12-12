import { useLang } from "@/lib/i18n";

export type LogoKey = "dgt" | "skill-india" | "iti" | "nielit";

export const LOGOS: Record<
  LogoKey,
  { src: string; name: string; label: string; url: string }
> = {
  dgt: {
    src: "/media/logos/dgt.png",
    name: "Directorate General of Training",
    label: "NCVT affiliation",
    url: "https://dgt.gov.in",
  },
  "skill-india": {
    src: "/media/logos/skill-india.png",
    name: "Skill India",
    label: "Ministry of Skill Development",
    url: "https://www.msde.gov.in",
  },
  iti: {
    src: "/media/logos/iti.png",
    name: "Industrial Training Institute",
    label: "Craftsmen Training Scheme",
    url: "https://dgt.gov.in/en/cts-details",
  },
  nielit: {
    src: "/media/logos/nielit.png",
    name: "NIELIT",
    label: "Accredited centre",
    url: "https://www.nielit.gov.in",
  },
};

export function LogoBadge({
  id,
  size = "sm",
  showLabel = false,
}: {
  id: LogoKey;
  size?: "sm" | "md";
  showLabel?: boolean;
}) {
  const { tr } = useLang();
  const item = LOGOS[id];

  return (
    <a
      className={`seal-badge size-${size}`}
      href={item.url}
      target="_blank"
      rel="noreferrer"
      title={item.name}
      aria-label={item.name}
    >
      <span className="seal-img-wrap">
        <img src={item.src} alt={item.name} loading="lazy" />
      </span>
      {showLabel && <span className="seal-label">{tr(item.label)}</span>}
    </a>
  );
}

export function LogoRow({
  ids,
  size = "sm",
  showLabel = false,
  className = "",
}: {
  ids: LogoKey[];
  size?: "sm" | "md";
  showLabel?: boolean;
  className?: string;
}) {
  return (
    <div className={`seal-row ${className}`.trim()}>
      {ids.map((id) => (
        <LogoBadge key={id} id={id} size={size} showLabel={showLabel} />
      ))}
    </div>
  );
}
