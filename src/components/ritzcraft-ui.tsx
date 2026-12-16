import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { useSite } from "@/lib/ritzcraft-context";

export type IconName = "arrow" | "spark" | "menu" | "close" | "pin" | "mail" | "phone" | "calendar" | "plus" | "edit" | "trash" | "search" | "check" | "instagram" | "whatsapp" | "chevron" | "logout" | "camera" | "grid" | "settings" | "eye" | "external";

export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths: Record<IconName, ReactNode> = {
    arrow: <><path d="M4 12h16"/><path d="m13 5 7 7-7 7"/></>,
    spark: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    phone: <><path d="M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 3a13 13 0 0 1-7-7l3-2-2-5Z"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    edit: <><path d="m15 5 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16l-1 4Z"/></>,
    trash: <><path d="M4 7h16M10 11v6M14 11v6M5 7l1 14h12l1-14M9 7V4h6v3"/></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4 4"/></>,
    check: <><path d="m5 12 4 4L19 6"/></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></>,
    whatsapp: <><path d="M20.2 11.6a8.2 8.2 0 0 1-12.1 7.2L4 20l1.2-4A8.2 8.2 0 1 1 20.2 11.6Z"/><path d="M8.8 8.4c.5 2.4 2.3 4.3 4.7 4.8l1-1 2 1c-.2 1.1-.9 1.8-2 2-3.7-.5-6.2-3-6.7-6.7.2-1.1.9-1.8 2-2l1 2-1 1Z"/></>,
    chevron: <><path d="m7 10 5 5 5-5"/></>,
    logout: <><path d="M10 17l5-5-5-5M15 12H3"/><path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7"/></>,
    camera: <><path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v10H2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="3"/></>,
    grid: <><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="5" rx="1"/><rect x="13" y="10" width="8" height="11" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1a1.8 1.8 0 0 1-2.5 2.5L16.9 17a1.8 1.8 0 0 0-3 .9v.3a1.8 1.8 0 0 1-3.6 0v-.3a1.8 1.8 0 0 0-3-.9l-.1.1a1.8 1.8 0 0 1-2.5-2.5l.1-.1a1.8 1.8 0 0 0-.9-3h-.3a1.8 1.8 0 0 1 0-3.6h.3a1.8 1.8 0 0 0 .9-3l-.1-.1a1.8 1.8 0 0 1 2.5-2.5l.1.1a1.8 1.8 0 0 0 3-.9v-.3a1.8 1.8 0 0 1 3.6 0v.3a1.8 1.8 0 0 0 3 .9l.1-.1a1.8 1.8 0 0 1 2.5 2.5l-.1.1a1.8 1.8 0 0 0 .9 3h.3a1.8 1.8 0 0 1 0 3.6h-.3a1.8 1.8 0 0 0-.9 3Z"/></>,
    eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></>,
    external: <><path d="M14 4h6v6M20 4l-9 9"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" className={className} {...common}>{paths[name]}</svg>;
}

export function ImageFrame({ src, alt, className = "", priority = false, aspect = "aspect-[4/3]" }: { src: string; alt: string; className?: string; priority?: boolean; aspect?: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`image-frame relative overflow-hidden ${aspect} ${className}`}>
      {!failed ? <img src={src} alt={alt} width={1200} height={900} fetchPriority={priority ? "high" : "auto"} loading={priority ? "eager" : "lazy"} onError={() => setFailed(true)} className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.035]" /> : <div className="image-fallback absolute inset-0 grid place-items-center px-6 text-center"><span className="font-display text-2xl">{alt}</span></div>}
    </div>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`eyebrow ${light ? "text-champagne" : ""}`}>{children}</p>;
}

export function SectionHeading({ eyebrow, title, copy, light = false, center = false }: { eyebrow: string; title: string; copy?: string; light?: boolean; center?: boolean }) {
  return <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl`}><Eyebrow light={light}>{eyebrow}</Eyebrow><h2 className={`section-title mt-4 ${light ? "text-white" : "text-foreground"}`}>{title}</h2>{copy && <p className={`mt-5 max-w-2xl text-base leading-8 ${light ? "text-white/65" : "text-muted-foreground"} ${center ? "mx-auto" : ""}`}>{copy}</p>}</div>;
}

export function GoldLink({ to, children, outline = false }: { to: "/" | "/about" | "/services" | "/events" | "/gallery" | "/contact" | "/privacy-policy" | "/terms-and-conditions" | "/admin/login"; children: ReactNode; outline?: boolean }) {
  return <Link to={to} className={`gold-link ${outline ? "gold-link-outline" : ""}`}>{children}<Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" /></Link>;
}

const publicLinks = [
  ["Home", "/"], ["About Us", "/about"], ["Services", "/services"], ["Our Events", "/events"], ["Gallery", "/gallery"], ["Contact Us", "/contact"],
] as const;

export function SiteHeader() {
  const { site } = useSite();
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header sticky top-0 z-40">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-3.5 md:px-10 lg:px-14">
        <Link to="/" aria-label={`${site.settings.logoText} home`} className="brand-mark group">
          <span className="brand-symbol"><Icon name="spark" className="size-5" /></span>
          <span><span className="block font-display text-[1.55rem] leading-none tracking-[0.12em]">{site.settings.logoText}</span><span className="mt-1 block text-[0.55rem] font-semibold tracking-[0.2em] text-muted-foreground">EVENTS &amp; PRODUCTIONS LLP</span></span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {publicLinks.map(([label, to]) => <Link key={to} to={to} className="nav-link">{label}</Link>)}
          <Link to="/contact" className="nav-cta">Plan Your Event <Icon name="arrow" className="size-4" /></Link>
        </nav>
        <button type="button" className="icon-button lg:hidden" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}><Icon name={open ? "close" : "menu"} /></button>
      </div>
      {open && <nav className="mobile-nav lg:hidden" aria-label="Mobile navigation">{publicLinks.map(([label, to]) => <Link key={to} to={to} onClick={() => setOpen(false)} className="mobile-nav-link">{label}<Icon name="arrow" className="size-4" /></Link>)}<Link to="/contact" onClick={() => setOpen(false)} className="nav-cta mt-3 justify-center">Plan Your Event <Icon name="arrow" className="size-4" /></Link></nav>}
    </header>
  );
}

export function SiteFooter() {
  const { site } = useSite();
  return (
    <footer className="site-footer">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_.8fr_1fr_1.2fr] lg:px-10 lg:py-20">
        <div><Link to="/" className="font-display text-3xl tracking-[.13em] text-white">{site.settings.logoText}</Link><p className="mt-2 text-[.62rem] tracking-[.22em] text-champagne">EVENTS &amp; PRODUCTIONS LLP</p><p className="mt-6 max-w-xs text-sm leading-7 text-white/55">{site.settings.footerText}</p></div>
        <div><h3 className="footer-heading">Explore</h3><div className="mt-5 grid gap-3">{publicLinks.map(([label, to]) => <Link key={to} to={to} className="footer-link">{label}</Link>)}</div></div>
        <div><h3 className="footer-heading">Our Services</h3><div className="mt-5 grid gap-3">{site.services.filter((item) => item.enabled).slice(0, 5).map((service) => <Link key={service.id} to="/services" className="footer-link">{service.title}</Link>)}</div></div>
        <div><h3 className="footer-heading">Get in touch</h3><p className="mt-5 flex items-start gap-3 text-sm leading-6 text-white/60"><Icon name="pin" className="mt-1 size-4 shrink-0 text-champagne" />{site.company.location}</p><a className="footer-link mt-3 flex items-center gap-3" href={`mailto:${site.company.officialEmail}`}><Icon name="mail" className="size-4 text-champagne" />{site.company.officialEmail}</a><Link to="/contact" className="footer-link mt-3 inline-flex items-center gap-2">Contact the team <Icon name="arrow" className="size-4" /></Link></div>
      </div>
      <div className="mx-auto flex max-w-[1280px] flex-col gap-4 border-t border-white/10 px-6 py-6 text-xs text-white/45 md:flex-row md:items-center md:justify-between lg:px-10"><p>© {new Date().getFullYear()} {site.settings.copyright}. All rights reserved.</p><div className="flex flex-wrap gap-5"><Link to="/privacy-policy" className="footer-link">Privacy Policy</Link><Link to="/terms-and-conditions" className="footer-link">Terms &amp; Conditions</Link><span>Designed and Developed by SOSynch AI Tech</span><Link to="/admin/login" className="footer-link">Admin Login</Link></div></div>
    </footer>
  );
}

export function FloatingContact() {
  const { site } = useSite();
  const actions = [
    { label: "Instagram", icon: "instagram" as const, href: site.company.instagram || "/contact", external: Boolean(site.company.instagram) },
    { label: "WhatsApp", icon: "whatsapp" as const, href: site.company.whatsapp ? `https://wa.me/${site.company.whatsapp.replace(/\D/g, "")}` : "/contact", external: Boolean(site.company.whatsapp) },
    { label: "Call", icon: "phone" as const, href: site.company.phone ? `tel:${site.company.phone}` : "/contact", external: Boolean(site.company.phone) },
  ];
  return <div className="floating-contact" aria-label="Quick contact">{actions.map((action) => action.external ? <a key={action.label} href={action.href} target={action.label === "Instagram" ? "_blank" : undefined} rel={action.label === "Instagram" ? "noreferrer" : undefined} aria-label={`${action.label} Ritzcraft`} title={action.label} className={`float-action float-${action.icon}`}><Icon name={action.icon} /></a> : <Link key={action.label} to="/contact" aria-label={`${action.label} contact details not set`} title={`${action.label} — add a link in admin settings`} className={`float-action float-${action.icon}`}><Icon name={action.icon} /></Link>)}</div>;
}

export function PublicLayout({ children }: { children: ReactNode }) {
  return <><SiteHeader /><main id="main-content">{children}</main><SiteFooter /><FloatingContact /></>;
}

export function PageIntro({ label, title, copy }: { label: string; title: string; copy: string }) {
  return <section className="page-intro"><div className="mx-auto max-w-[1280px] px-6 py-20 md:py-28 lg:px-10"><Eyebrow>{label}</Eyebrow><h1 className="page-title mt-5 max-w-4xl">{title}</h1><p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">{copy}</p></div></section>;
}