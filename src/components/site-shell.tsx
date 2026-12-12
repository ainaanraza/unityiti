import { useLang } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, FileCheck2, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LogoRow } from "@/components/logo-marks";

const prospectus = { url: "/media/files/prospectus.pdf" };

const links = [
  { to: "/about", label: "About Unity" },
  { to: "/courses", label: "Courses" },
  { to: "/facilities", label: "Facilities" },
  { to: "/gallery", label: "Gallery" },
  { to: "/social", label: "Social Media" },
  { to: "/admission", label: "Admission" },
  { to: "/disclosure", label: "Official information" },
  { to: "/contact", label: "Contact" },
] as const;

type NavSubItem =
  | { kind: "route"; to: string; hash?: string; label: string; desc: string }
  | { kind: "external"; href: string; label: string; desc: string };

type NavGroup = {
  id: string;
  label: string;
  items: NavSubItem[];
};

const navGroups: NavGroup[] = [
  {
    id: "academics",
    label: "Academics",
    items: [
      { kind: "route", to: "/courses", label: "Courses", desc: "6 NCVT trades & short courses" },
      {
        kind: "route",
        to: "/facilities",
        label: "Facilities",
        desc: "Workshops, labs & amenities",
      },
    ],
  },
  {
    id: "admissions",
    label: "Admissions",
    items: [
      { kind: "route", to: "/admission", label: "Admission", desc: "Process, rules & documents" },
      {
        kind: "route",
        to: "/admission",
        hash: "application-form",
        label: "Apply now",
        desc: "Submit an admission enquiry",
      },
      {
        kind: "external",
        href: prospectus.url,
        label: "Download prospectus",
        desc: "Institute brochure (PDF)",
      },
    ],
  },
];

export function SiteHeader() {
  const { tr } = useLang();
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({});
  const hdr = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open && !activeDropdown) return;
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setActiveDropdown(null);
      }
    };
    const out = (e: MouseEvent) => {
      if (e.target instanceof Node && !hdr.current?.contains(e.target)) {
        setOpen(false);
        setActiveDropdown(null);
      }
    };
    document.addEventListener("keydown", esc);
    document.addEventListener("mousedown", out);
    return () => {
      document.removeEventListener("keydown", esc);
      document.removeEventListener("mousedown", out);
    };
  }, [open, activeDropdown]);

  const closeAll = () => {
    setOpen(false);
    setActiveDropdown(null);
  };

  const toggleMobileGroup = (id: string) => {
    setMobileExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderGroup = (group: NavGroup) => {
    const isOpen = activeDropdown === group.id;
    return (
      <div
        key={group.id}
        className="uh-nav-group"
        data-open={isOpen}
        onMouseEnter={() => setActiveDropdown(group.id)}
        onMouseLeave={() => setActiveDropdown((prev) => (prev === group.id ? null : prev))}
      >
        <button
          type="button"
          className="uh-nav-trigger"
          aria-expanded={isOpen}
          aria-haspopup="true"
          onClick={() => setActiveDropdown((prev) => (prev === group.id ? null : group.id))}
        >
          <span>{tr(group.label)}</span>
          <ChevronDown size={15} className="uh-chev" aria-hidden="true" />
        </button>
        <div className="uh-dropdown" role="menu" aria-label={tr(group.label)}>
          <div className="uh-dropdown-card">
            {group.items.map((item) =>
              item.kind === "external" ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="uh-drop-link"
                  role="menuitem"
                  onClick={closeAll}
                >
                  <span>
                    <strong>{tr(item.label)}</strong>
                    <small>{tr(item.desc)}</small>
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ) : (
                <Link
                  key={`${item.to}-${item.hash ?? ""}`}
                  to={item.to}
                  {...(item.hash
                    ? {
                        hash: item.hash,
                        hashScrollIntoView: { block: "start" as const, behavior: "instant" as const },
                      }
                    : {})}
                  className="uh-drop-link"
                  role="menuitem"
                  onClick={closeAll}
                >
                  <span>
                    <strong>{tr(item.label)}</strong>
                    <small>{tr(item.desc)}</small>
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              ),
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <header className="uh-hdr" ref={hdr} data-open={open}>
      <div className="uh-main">
        <Link className="uh-logo" to="/" onClick={closeAll} aria-label={tr("Unity ITI home")}>
          <img src="/media/logo.png" alt="" />
          <span>
            <b>{tr("UNITY PVT. ITI")}</b>
            <small>{tr("PRIVATE INDUSTRIAL TRAINING INSTITUTE · LUCKNOW")}</small>
          </span>
        </Link>

        <nav className="uh-nav" aria-label={tr("Main navigation")}>
          <Link to="/about" className="uh-nav-link" onClick={closeAll}>
            {tr("About Unity")}
          </Link>
          {renderGroup(navGroups[0]!)}
          <Link to="/gallery" className="uh-nav-link" onClick={closeAll}>
            {tr("Gallery")}
          </Link>
          <Link to="/social" className="uh-nav-link" onClick={closeAll}>
            {tr("Social Media")}
          </Link>
          {renderGroup(navGroups[1]!)}
          <Link to="/contact" className="uh-nav-link" onClick={closeAll}>
            {tr("Contact")}
          </Link>
          <Button
            variant="ghost"
            className="uh-menu"
            aria-label={tr("Menu")}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </nav>

        <div className="uh-cta">
          <Button asChild className="uh-pill">
            <Link
              to="/admission"
              search={true}
              hash="application-form"
              hashScrollIntoView={{ block: "start", behavior: "instant" }}
              onClick={() => {
                closeAll();
                document.getElementById("application-form")?.scrollIntoView({
                  block: "start",
                  behavior: "instant",
                });
              }}
            >
              {tr("Apply now")}
            </Link>
          </Button>
        </div>
      </div>

      <nav id="site-menu" className="uh-panel" aria-label={tr("Menu")}>
        <Link to="/about" className="uh-mob-direct" onClick={closeAll}>
          <span>{tr("About Unity")}</span>
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
        {navGroups.map((group) => {
          const expanded = !!mobileExpanded[group.id];
          return (
            <div key={group.id} className="uh-mob-group" data-expanded={expanded}>
              <button
                type="button"
                className="uh-mob-trigger"
                aria-expanded={expanded}
                onClick={() => toggleMobileGroup(group.id)}
              >
                <span>{tr(group.label)}</span>
                <ChevronDown size={18} className="uh-chev" aria-hidden="true" />
              </button>
              <div className="uh-mob-sub">
                <div>
                  {group.items.map((item) =>
                    item.kind === "external" ? (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="uh-mob-sublink"
                        onClick={closeAll}
                      >
                        <span>{tr(item.label)}</span>
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        key={`${item.to}-${item.hash ?? ""}`}
                        to={item.to}
                        {...(item.hash
                          ? {
                              hash: item.hash,
                              hashScrollIntoView: {
                                block: "start" as const,
                                behavior: "instant" as const,
                              },
                            }
                          : {})}
                        className="uh-mob-sublink"
                        onClick={closeAll}
                      >
                        <span>{tr(item.label)}</span>
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </Link>
                    ),
                  )}
                </div>
              </div>
            </div>
          );
        })}
        <Link to="/gallery" className="uh-mob-direct" onClick={closeAll}>
          <span>{tr("Gallery")}</span>
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
        <Link to="/social" className="uh-mob-direct" onClick={closeAll}>
          <span>{tr("Social Media")}</span>
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
        <Link to="/contact" className="uh-mob-direct" onClick={closeAll}>
          <span>{tr("Contact")}</span>
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
        <div className="uh-mob-cta">
          <Button asChild className="uh-pill w-full justify-center">
            <Link
              to="/admission"
              search={true}
              hash="application-form"
              hashScrollIntoView={{ block: "start", behavior: "instant" }}
              onClick={closeAll}
            >
              {tr("Apply now")}
            </Link>
          </Button>
        </div>
        <Link to="/disclosure" className="uh-mob-official" onClick={closeAll}>
          <span>
            <FileCheck2 size={15} aria-hidden="true" />
            {tr("Official information")}
          </span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </nav>
    </header>
  );
}

export function OfficialInfoTab() {
  const { tr } = useLang();
  return (
    <Link
      to="/disclosure"
      className="official-corner-tab"
      aria-label={tr("Official information")}
      title={tr("Official information")}
    >
      <FileCheck2 size={15} aria-hidden="true" />
      <span>{tr("Official info")}</span>
    </Link>
  );
}

export function SiteFooter() {
  const { tr } = useLang();
  return (
    <footer className="site-footer">
      <div className="wrap footer-top">
        <div>
          <Link to="/" className="footer-wordmark">
            {tr("UNITY ITI")}
            <span>{tr("LUCKNOW · EST. 1995")}</span>
          </Link>
          <p>{tr("Real skills. Real futures.")}</p>
          <LogoRow ids={["dgt", "skill-india", "iti", "nielit"]} size="sm" className="footer-seals" />
        </div>
        <div className="footer-links">
          {links.map((n) => (
            <Link key={n.to} to={n.to}>
              {tr(n.label)}
            </Link>
          ))}
          <a href={prospectus.url} target="_blank" rel="noreferrer">
            {tr("Download prospectus")}
          </a>
        </div>
        <div>
          <p>
            {tr("Unity College Campus, Husainabad")}
            <br />
            {tr("Lucknow, Uttar Pradesh 226003")}
          </p>
          <a href="tel:+917522826222">+91 75228 26222</a>
          <br />
          <a href="mailto:uitioffice@gmail.com">{tr("uitioffice@gmail.com")}</a>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>
          © {tr("Unity Private ITI")}
        </span>
        <span>{tr("Affiliated to NCVT, Government of India · MIS PR09000553")}</span>
      </div>
    </footer>
  );
}
