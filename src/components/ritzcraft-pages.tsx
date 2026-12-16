import { useMemo, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useSite } from "@/lib/ritzcraft-context";
import type { Enquiry, EventItem, GalleryItem } from "@/lib/ritzcraft-data";
import { Icon, ImageFrame, Eyebrow, SectionHeading, GoldLink, PageIntro } from "@/components/ritzcraft-ui";

const featureCards = [
  { title: "Creative Event Concepts", body: "A thoughtful point of view, shaped around the people and purpose behind your gathering." },
  { title: "Personalized Planning", body: "A collaborative process that keeps your priorities at the centre of every decision." },
  { title: "Attention to Detail", body: "The small details are considered alongside the moments everyone will remember." },
  { title: "Seamless Event Execution", body: "Careful coordination helps the event feel natural, welcoming and well paced." },
];

function EventCard({ item, onOpen }: { item: EventItem; onOpen: (item: EventItem) => void }) {
  return <article className="group overflow-hidden border border-border/70 bg-card"><ImageFrame src={item.image} alt={item.title} aspect="aspect-[1.42/1]" className="transition-colors" /><div className="p-6 md:p-7"><div className="flex items-center justify-between gap-3"><span className="eyebrow !mb-0">{item.category}</span><span className="text-[.68rem] uppercase tracking-[.15em] text-muted-foreground">Demo concept</span></div><h3 className="mt-3 font-display text-2xl text-foreground">{item.title}</h3><p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground"><Icon name="pin" className="size-4 text-primary" />{item.location}</p><p className="mt-4 line-clamp-2 text-sm leading-6 text-muted-foreground">{item.description}</p><button type="button" onClick={() => onOpen(item)} className="text-link mt-5">View Details <Icon name="arrow" className="size-4" /></button></div></article>;
}

function EventDetails({ item, onClose }: { item: EventItem; onClose: () => void }) {
  return <div className="overlay-modal" role="presentation" onClick={onClose}><section className="modal-card max-w-3xl" role="dialog" aria-modal="true" aria-labelledby="event-dialog-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" type="button" onClick={onClose} aria-label="Close event details"><Icon name="close" /></button><ImageFrame src={item.image} alt={item.title} aspect="aspect-[16/8]" /><div className="p-7 md:p-10"><Eyebrow>{item.category} · Illustrative concept</Eyebrow><h2 id="event-dialog-title" className="section-title mt-3">{item.title}</h2><p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground"><Icon name="pin" className="size-4 text-primary" />{item.location}</p><p className="mt-5 leading-8 text-muted-foreground">{item.description}</p><Link to="/contact" className="gold-link mt-8">Plan a similar event <Icon name="arrow" className="size-4" /></Link></div></section></div>;
}

function EventGrid({ items }: { items: EventItem[] }) {
  const [selected, setSelected] = useState<EventItem | null>(null);
  return <><div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{items.map((item) => <EventCard key={item.id} item={item} onOpen={setSelected} />)}</div>{selected && <EventDetails item={selected} onClose={() => setSelected(null)} />}</>;
}

function ContactForm({ compact = false }: { compact?: boolean }) {
  const { setSite } = useSite();
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const enquiry: Enquiry = {
      id: `enquiry-${Date.now()}`,
      createdAt: new Date().toISOString(),
      name: String(form.get("name") || "").trim(),
      email: String(form.get("email") || "").trim(),
      phone: String(form.get("phone") || "").trim(),
      eventType: String(form.get("eventType") || ""),
      eventDate: String(form.get("eventDate") || ""),
      eventLocation: String(form.get("eventLocation") || "").trim(),
      budget: String(form.get("budget") || ""),
      message: String(form.get("message") || "").trim(),
      status: "Pending",
    };
    if (!enquiry.name || !enquiry.email || !enquiry.eventType || !enquiry.message) {
      setError("Please complete your name, email, event type and message.");
      return;
    }
    setSite((current) => ({ ...current, enquiries: [enquiry, ...current.enquiries] }));
    event.currentTarget.reset();
    setError("");
    setSent(true);
  }

  return <form id="enquiry" onSubmit={submit} className={`contact-form ${compact ? "contact-form-compact" : ""}`}>
    <div className="grid gap-5 sm:grid-cols-2">
      <label className="form-field"><span>Full Name <b>*</b></span><input name="name" autoComplete="name" required placeholder="Your name" /></label>
      <label className="form-field"><span>Email Address <b>*</b></span><input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
      <label className="form-field"><span>Phone Number</span><input name="phone" autoComplete="tel" type="tel" placeholder="Your phone number" /></label>
      <label className="form-field"><span>Event Type <b>*</b></span><select name="eventType" required defaultValue=""><option value="" disabled>Select an event</option><option>Wedding</option><option>Corporate event</option><option>Birthday celebration</option><option>Concert or live show</option><option>Private party</option><option>Exhibition or trade show</option><option>Product launch</option><option>Other</option></select></label>
      <label className="form-field"><span>Event Date</span><input name="eventDate" type="date" /></label>
      <label className="form-field"><span>Event Location</span><input name="eventLocation" placeholder="City or venue" /></label>
      <label className="form-field sm:col-span-2"><span>Estimated Budget</span><select name="budget" defaultValue=""><option value="">Choose a range (optional)</option><option>Under ₹2 lakh</option><option>₹2–5 lakh</option><option>₹5–10 lakh</option><option>₹10–25 lakh</option><option>₹25 lakh+</option><option>To be discussed</option></select></label>
      <label className="form-field sm:col-span-2"><span>Tell us about your event <b>*</b></span><textarea name="message" required rows={compact ? 3 : 5} placeholder="Share your ideas, priorities and anything else we should know." /></label>
    </div>
    {error && <p className="mt-4 text-sm text-destructive" role="alert">{error}</p>}
    {sent && <p className="form-success mt-4" role="status">Your enquiry is saved in this browser demo only. No message has been sent to Ritzcraft.</p>}
    <button className="gold-link mt-6" type="submit">Send Enquiry <Icon name="arrow" className="size-4" /></button>
  </form>;
}

function ContactDetails() {
  const { site } = useSite();
  return <div className="space-y-7">
    <div><p className="eyebrow">Visit or write</p><p className="mt-3 flex items-start gap-3 text-sm leading-7 text-muted-foreground"><Icon name="pin" className="mt-1 size-4 shrink-0 text-primary" />{site.company.location}<br />{site.company.address}</p></div>
    <div><p className="eyebrow">Official enquiries</p><a className="mt-3 inline-flex items-center gap-3 text-sm text-foreground transition-colors hover:text-primary" href={`mailto:${site.company.officialEmail}`}><Icon name="mail" className="size-4 text-primary" />{site.company.officialEmail}</a></div>
    <div><p className="eyebrow">Designated partner</p><p className="mt-3 text-sm text-foreground">{site.company.partner}</p><a className="mt-2 inline-flex items-center gap-3 text-sm text-foreground transition-colors hover:text-primary" href={`mailto:${site.company.contactEmail}`}><Icon name="mail" className="size-4 text-primary" />{site.company.contactEmail}</a></div>
    <div><p className="eyebrow">Phone</p><p className="mt-3 text-sm text-muted-foreground">{site.company.phone || "Phone number not provided — add it in the admin panel."}</p></div>
  </div>;
}

export function HomePage() {
  const { site } = useSite();
  const [selected, setSelected] = useState<EventItem | null>(null);
  const hero = site.hero;
  return <>
    {hero.enabled && <section className="hero-section relative isolate min-h-[calc(100svh-76px)] overflow-hidden bg-primary">
      <img src={hero.image} alt="An elegant celebration setting in warm evening light" width={2200} height={1400} fetchPriority="high" className="hero-image absolute inset-0 -z-20 size-full object-cover" />
      <div className="hero-shade absolute inset-0 -z-10" />
      <div className="mx-auto flex min-h-[calc(100svh-76px)] max-w-[1440px] items-center px-6 pb-24 pt-16 md:px-12 lg:px-20"><div className="max-w-[850px] animate-fade-up"><Eyebrow light>Ritzcraft Events &amp; Productions LLP · Jalgaon, Maharashtra</Eyebrow><h1 className="hero-title mt-6 text-white">{hero.heading}</h1><p className="mt-7 max-w-[650px] text-base leading-8 text-white/75 md:text-lg">{hero.subtitle}</p><div className="mt-9 flex flex-wrap gap-4"><Link to="/events" className="hero-button">Explore Our Events <Icon name="arrow" className="size-4" /></Link><Link to="/contact" className="hero-button hero-button-ghost">{hero.primaryCta}</Link></div></div></div>
      <a href="#home-about" className="scroll-cue"><span className="scroll-line" /><span>SCROLL TO DISCOVER</span></a>
      <span className="hero-index">01 <i /> 06</span>
    </section>}

    <section id="home-about" className="section-space"><div className="mx-auto grid max-w-[1280px] items-center gap-12 px-6 lg:grid-cols-[.95fr_1.05fr] lg:gap-20 lg:px-10"><div className="relative"><ImageFrame src={site.gallery[6]?.image || site.hero.image} alt="An elegant event venue with warm, considered styling" aspect="aspect-[.86/1]" className="group" /><div className="image-note"><Icon name="spark" className="size-5" /><span>Moments, thoughtfully made</span></div></div><div className="py-4"><SectionHeading eyebrow="A little about us" title="Crafting Moments That Last Forever" copy={site.about.intro} /><div className="mt-9 grid gap-5 border-t border-border pt-6 sm:grid-cols-2"><div><h3 className="font-display text-xl">Creative concepts</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Fresh ideas shaped by your vision and the feeling you want guests to take home.</p></div><div><h3 className="font-display text-xl">Considered production</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Planning and event production brought together with care and attention to detail.</p></div></div><GoldLink to="/about" outline>Read More</GoldLink></div></div></section>

    <section className="section-space bg-ivory"><div className="mx-auto max-w-[1280px] px-6 lg:px-10"><div className="flex flex-col justify-between gap-8 md:flex-row md:items-end"><SectionHeading eyebrow="What we do" title="A thoughtful approach to every occasion" copy="Explore event planning and production services, shaped around the character of each gathering." /><GoldLink to="/services" outline>View all services</GoldLink></div><div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{site.services.filter((item) => item.enabled).slice(0, 4).map((service, index) => <article key={service.id} className="service-preview group"><ImageFrame src={service.image} alt={service.title} aspect="aspect-[.92/1]" /><div className="service-preview-copy"><span className="text-[.65rem] tracking-[.15em] text-champagne">0{index + 1}</span><h3 className="mt-2 font-display text-2xl text-white">{service.title}</h3><p className="mt-2 line-clamp-2 text-sm leading-6 text-white/65">{service.description}</p><Link to="/services" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.14em] text-champagne">Learn More <Icon name="arrow" className="size-4" /></Link></div></article>)}</div></div></section>

    <section className="section-space"><div className="mx-auto max-w-[1280px] px-6 lg:px-10"><div className="flex flex-col justify-between gap-8 md:flex-row md:items-end"><SectionHeading eyebrow="Selected concepts" title="Gatherings with their own point of view" copy="Explore illustrative portfolio concepts. Replace demo entries with approved Ritzcraft event work before publishing." /><GoldLink to="/events" outline>Explore our events</GoldLink></div><div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{site.events.slice(0, 3).map((event) => <EventCard key={event.id} item={event} onOpen={setSelected} />)}</div></div></section>

    <section className="why-section"><div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-28"><SectionHeading eyebrow="The Ritzcraft approach" title="Thoughtful from the first conversation" copy="The best experiences feel effortless to attend because each detail has been considered." light /><div className="mt-14 grid gap-9 sm:grid-cols-2 lg:grid-cols-4">{featureCards.map((item, index) => <article key={item.title} className="why-card"><span className="why-number">0{index + 1}</span><div className="mt-7 h-px w-12 bg-champagne/75" /><h3 className="mt-6 font-display text-2xl text-white">{item.title}</h3><p className="mt-3 text-sm leading-7 text-white/55">{item.body}</p></article>)}</div></div></section>

    <GalleryPreview items={site.gallery.slice(0, 5)} />

    <section className="testimonial-section"><div className="mx-auto grid max-w-[1280px] gap-12 px-6 py-20 lg:grid-cols-[.85fr_1.15fr] lg:px-10 lg:py-28"><SectionHeading eyebrow="Kind words" title="A feeling worth remembering" copy="Sample testimonials are demo content and should be replaced with approved client feedback." /><div className="grid gap-5 sm:grid-cols-2">{site.testimonials.filter((item) => item.enabled).slice(0, 2).map((item) => <article key={item.id} className="testimonial-card"><span className="text-[.62rem] uppercase tracking-[.15em] text-primary">Demo testimonial</span><p className="mt-4 font-display text-xl leading-8 text-foreground">“{item.quote}”</p><div className="mt-6 border-t border-border pt-4"><p className="text-sm font-semibold">{item.name}</p><p className="mt-1 text-xs text-muted-foreground">{item.event}</p></div></article>)}</div></div></section>

    <section className="cta-band"><div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 px-6 py-16 md:flex-row md:items-center lg:px-10 lg:py-20"><div><Eyebrow light>Make room for something memorable</Eyebrow><h2 className="mt-3 max-w-3xl font-display text-4xl leading-tight text-white md:text-5xl">Let’s Create Something Extraordinary</h2><p className="mt-4 max-w-xl leading-7 text-white/65">Your special moments deserve exceptional planning. Let’s bring your vision to life.</p></div><Link to="/contact" className="hero-button shrink-0">Get In Touch <Icon name="arrow" className="size-4" /></Link></div></section>

    <section className="section-space"><div className="mx-auto grid max-w-[1280px] gap-12 px-6 lg:grid-cols-[.7fr_1.3fr] lg:gap-20 lg:px-10"><div><SectionHeading eyebrow="Say hello" title="Tell us what you’re imagining" copy="A few details are a helpful start. We’ll keep this demo enquiry in this browser only."/><div className="mt-9"><ContactDetails /></div></div><ContactForm compact /></div></section>
    {selected && <EventDetails item={selected} onClose={() => setSelected(null)} />}
  </>;
}

function GalleryPreview({ items }: { items: GalleryItem[] }) {
  return <section className="section-space"><div className="mx-auto max-w-[1280px] px-6 lg:px-10"><div className="flex flex-col justify-between gap-8 md:flex-row md:items-end"><SectionHeading eyebrow="In pictures" title="A glimpse of the atmosphere" copy="A collection of visual references for celebrations, gatherings and live experiences."/><GoldLink to="/gallery" outline>View Full Gallery</GoldLink></div><div className="gallery-preview-grid mt-12">{items.map((item, index) => <Link key={item.id} to="/gallery" className={`gallery-tile gallery-tile-${index + 1} group`}><ImageFrame src={item.image} alt={item.title} aspect="aspect-auto"/><span className="gallery-caption"><span>{item.category}</span><strong>{item.title}</strong></span></Link>)}</div></div></section>;
}

export function AboutPage() {
  const { site } = useSite();
  const company = site.company;
  return <><PageIntro label="About Ritzcraft" title="A creative partner for the moments that bring us together." copy={site.about.intro} />
    <section className="section-space"><div className="mx-auto grid max-w-[1280px] items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10"><ImageFrame src={site.gallery[0]?.image || site.hero.image} alt="An elegant celebration setting" aspect="aspect-[1.1/1]" className="group"/><div><SectionHeading eyebrow="Our approach" title="Carefully planned. Personal by design." copy={site.about.approach}/><div className="mt-9 space-y-7"><div><h3 className="font-display text-2xl">Our vision</h3><p className="mt-2 leading-7 text-muted-foreground">{site.about.vision}</p></div><div><h3 className="font-display text-2xl">Our mission</h3><p className="mt-2 leading-7 text-muted-foreground">{site.about.mission}</p></div></div></div></div></section>
    <section className="company-details-section"><div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20"><SectionHeading eyebrow="Company information" title="Ritzcraft Events and Productions LLP" copy="Company details supplied for this website."/><dl className="company-grid mt-10">{[["Entity name", company.entityName], ["Business category", "Event Management Company"], ["Incorporation / registration", company.incorporationDate], ["Registrar of Companies", company.roc], ["NIC Code", company.nicCode], ["Business location", company.location], ["Designated Partner", company.partner], ["Official email", company.officialEmail], ["Contact email", company.contactEmail], ["Address", company.address]].map(([label, value]) => <div key={label} className="company-detail"><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div></section>
    <section className="cta-band"><div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-6 px-6 py-14 md:flex-row md:items-center lg:px-10"><div><Eyebrow light>Start with a conversation</Eyebrow><h2 className="mt-3 font-display text-4xl text-white">Share the occasion you have in mind.</h2></div><GoldLink to="/contact">Plan Your Event</GoldLink></div></section>
  </>;
}

export function ServicesPage() {
  const { site } = useSite();
  return <><PageIntro label="What we do" title="One occasion at a time. Every detail considered." copy="From celebrations to business gatherings, discover planning and event production services that can be shaped around your brief."/>
    <section className="section-space"><div className="mx-auto max-w-[1280px] space-y-16 px-6 lg:space-y-24 lg:px-10">{site.services.filter((item) => item.enabled).map((service, index) => <article key={service.id} className={`service-detail ${index % 2 ? "lg:grid-flow-dense" : ""}`}><ImageFrame src={service.image} alt={service.title} aspect="aspect-[1.25/1]" className={`group ${index % 2 ? "lg:col-start-2" : ""}`} /><div className={index % 2 ? "lg:col-start-1 lg:row-start-1" : ""}><Eyebrow>Service 0{index + 1}</Eyebrow><h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">{service.title}</h2><p className="mt-5 leading-8 text-muted-foreground">{service.details}</p><ul className="mt-6 grid gap-3 sm:grid-cols-2">{service.features.map((feature) => <li key={feature} className="feature-list-item"><Icon name="check" className="size-4 text-primary"/>{feature}</li>)}</ul><Link to="/contact" hash="enquiry" className="gold-link mt-8">Enquire about this service <Icon name="arrow" className="size-4"/></Link></div></article>)}</div></section>
    <section className="cta-band"><div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-7 px-6 py-16 md:flex-row md:items-center lg:px-10"><div><Eyebrow light>Have a different idea?</Eyebrow><h2 className="mt-3 font-display text-4xl text-white">Let’s shape it together.</h2></div><GoldLink to="/contact">Tell us about it</GoldLink></div></section>
  </>;
}

export function EventsPage() {
  const { site } = useSite();
  const categories = useMemo(() => ["All events", ...new Set(site.events.map((event) => event.category))], [site.events]);
  const [active, setActive] = useState("All events");
  const visible = site.events.filter((event) => active === "All events" || event.category === active);
  return <><PageIntro label="Our events" title="An evolving collection of event ideas." copy="Explore illustrative portfolio concepts across celebrations, business events and live experiences. Replace demo entries with approved event work before launch."/><section className="section-space"><div className="mx-auto max-w-[1280px] px-6 lg:px-10"><div className="filter-bar" role="group" aria-label="Filter events by category">{categories.map((category) => <button key={category} type="button" aria-pressed={active === category} onClick={() => setActive(category)} className={`filter-pill ${active === category ? "filter-pill-active" : ""}`}>{category}</button>)}</div>{visible.length ? <div className="mt-10"><EventGrid items={visible}/></div> : <p className="py-16 text-center text-muted-foreground">No events in this category yet.</p>}</div></section><section className="cta-band"><div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-6 px-6 py-14 md:flex-row md:items-center lg:px-10"><div><Eyebrow light>Tell us about your occasion</Eyebrow><h2 className="mt-3 font-display text-4xl text-white">Let’s create a new story.</h2></div><GoldLink to="/contact">Plan Your Event</GoldLink></div></section></>;
}

export function GalleryPage() {
  const { site } = useSite();
  const categories = useMemo(() => ["All images", ...new Set(site.gallery.map((item) => item.category))], [site.gallery]);
  const [active, setActive] = useState("All images");
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const visible = site.gallery.filter((item) => active === "All images" || item.category === active);
  return <><PageIntro label="Gallery" title="The atmosphere is in the details." copy="Visual inspiration for weddings, corporate gatherings, celebrations and live experiences. Images can be updated by the admin."/><section className="section-space"><div className="mx-auto max-w-[1280px] px-6 lg:px-10"><div className="filter-bar" role="group" aria-label="Filter gallery by category">{categories.map((category) => <button key={category} type="button" aria-pressed={active === category} onClick={() => setActive(category)} className={`filter-pill ${active === category ? "filter-pill-active" : ""}`}>{category}</button>)}</div><div className="gallery-grid mt-10">{visible.map((item, index) => <button type="button" key={item.id} onClick={() => setSelected(item)} aria-label={`Preview ${item.title}`} className={`gallery-button group gallery-height-${index % 4}`}><ImageFrame src={item.image} alt={item.title} aspect="aspect-auto"/><span className="gallery-caption"><span>{item.category}</span><strong>{item.title}</strong></span></button>)}</div></div></section>{selected && <div className="overlay-modal" role="presentation" onClick={() => setSelected(null)}><section className="gallery-modal" role="dialog" aria-modal="true" aria-label={selected.title} onClick={(event) => event.stopPropagation()}><button className="modal-close" type="button" onClick={() => setSelected(null)} aria-label="Close image preview"><Icon name="close"/></button><ImageFrame src={selected.image} alt={selected.title} aspect="aspect-[16/10]"/><div className="flex items-center justify-between gap-4 px-5 py-4"><div><p className="eyebrow">{selected.category}</p><p className="mt-2 font-display text-xl">{selected.title}</p></div><button type="button" className="text-link" onClick={() => setSelected(null)}>Close</button></div></section></div>}</>;
}

export function ContactPage() {
  return <><PageIntro label="Contact us" title="Let’s begin with your idea." copy="Tell us a little about the occasion. The demo form saves your enquiry only in this browser and does not send it to the company."/><section className="section-space"><div className="mx-auto grid max-w-[1280px] gap-12 px-6 lg:grid-cols-[.7fr_1.3fr] lg:gap-20 lg:px-10"><div><SectionHeading eyebrow="Ritzcraft Events and Productions LLP" title="We’re ready to listen." copy="Based in Jalgaon, Maharashtra, India."/><div className="mt-10"><ContactDetails/></div><div className="mt-8 border-t border-border pt-6 text-sm leading-7 text-muted-foreground"><p>Address: Add the company address in the admin panel.</p><p className="mt-2">Phone: Add a phone number in the admin panel.</p></div></div><div className="form-panel"><div className="mb-8"><Eyebrow>Event enquiry</Eyebrow><h2 className="mt-3 font-display text-3xl">Tell us what you’re planning.</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">Fields marked with * are required.</p></div><ContactForm/></div></div></section></>;
}

export function PolicyPage({ kind }: { kind: "privacy" | "terms" }) {
  const { site } = useSite();
  const title = kind === "privacy" ? "Privacy Policy" : "Terms & Conditions";
  const text = kind === "privacy" ? site.settings.privacyPolicy : site.settings.terms;
  return <><PageIntro label="Website information" title={title} copy="This page is editable from the admin panel. Review and replace demo text before publishing."/><section className="section-space"><div className="mx-auto max-w-[900px] px-6 lg:px-10"><div className="policy-copy"><p>{text}</p>{kind === "privacy" && <><h2>Contact enquiries</h2><p>The contact form in this demonstration stores submissions in the current browser only. It does not send information to Ritzcraft or to a server. Clearing browser storage removes this demo data.</p><h2>Questions</h2><p>For company enquiries, contact <a href={`mailto:${site.company.officialEmail}`}>{site.company.officialEmail}</a>.</p></>}</div></div></section></>;
}
