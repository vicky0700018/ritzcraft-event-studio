export type CompanyProfile = {
  businessName: string;
  entityName: string;
  incorporationDate: string;
  roc: string;
  nicCode: string;
  location: string;
  officialEmail: string;
  partner: string;
  contactEmail: string;
  address: string;
  phone: string;
  whatsapp: string;
  instagram: string;
  facebook: string;
  otherSocials: string;
};

export type Service = {
  id: string;
  title: string;
  description: string;
  details: string;
  features: string[];
  image: string;
  enabled: boolean;
};

export type EventItem = {
  id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  image: string;
};

export type GalleryItem = {
  id: string;
  title: string;
  category: string;
  image: string;
};

export type Testimonial = {
  id: string;
  name: string;
  event: string;
  quote: string;
  enabled: boolean;
};

export type Enquiry = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  budget: string;
  message: string;
  status: "Pending" | "Contacted" | "Completed";
};

export type SiteData = {
  company: CompanyProfile;
  hero: { image: string; heading: string; subtitle: string; primaryCta: string; enabled: boolean };
  about: { intro: string; vision: string; mission: string; approach: string };
  services: Service[];
  events: EventItem[];
  gallery: GalleryItem[];
  testimonials: Testimonial[];
  enquiries: Enquiry[];
  settings: { logoText: string; footerText: string; copyright: string; privacyPolicy: string; terms: string };
};

export const STORAGE_KEY = "ritzcraft-site-demo-v1";
export const AUTH_KEY = "ritzcraft-admin-demo-auth";

export const companyDefaults: CompanyProfile = {
  businessName: "Ritzcraft Events and Productions LLP",
  entityName: "Ritzcraft Events and Productions LLP",
  incorporationDate: "August 14, 2026",
  roc: "RoC Mumbai",
  nicCode: "90 – Creative, Arts and Entertainment Activities",
  location: "Jalgaon, Maharashtra, India",
  officialEmail: "ritzevents79@gmail.com",
  partner: "Chintan Anand Jain",
  contactEmail: "chintanjain87921@gmail.com",
  address: "Address details can be added in the admin panel.",
  phone: "",
  whatsapp: "",
  instagram: "",
  facebook: "",
  otherSocials: "",
};

const photo = (id: string, width = 1000, height = 750) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&h=${height}&q=85`;

export const initialSiteData: SiteData = {
  company: companyDefaults,
  hero: {
    image: photo("photo-1519741497674-611481863552", 2200, 1400),
    heading: "Creating Extraordinary Experiences",
    subtitle: "From unforgettable celebrations to exceptional corporate experiences, we transform your vision into extraordinary moments.",
    primaryCta: "Plan Your Event",
    enabled: true,
  },
  about: {
    intro: "Ritzcraft Events and Productions LLP is an event management company based in Jalgaon, Maharashtra. We bring thoughtful planning, creative event concepts and considered production together to shape memorable experiences.",
    vision: "To make every gathering feel thoughtful, personal and beautifully considered.",
    mission: "To listen closely, plan carefully and create event experiences shaped around each client's vision.",
    approach: "Every event begins with a conversation. We align the details, atmosphere and production to the purpose of the occasion, then keep planning clear and collaborative.",
  },
  services: [
    { id: "weddings", title: "Wedding Planning & Management", description: "Thoughtful planning for a celebration that feels unmistakably yours.", details: "From the first planning conversation through the final moments of the day, we help bring the details, people and atmosphere together.", features: ["Creative concept and styling", "Planning timeline", "Vendor coordination", "On-day management"], image: photo("photo-1519741497674-611481863552"), enabled: true },
    { id: "corporate", title: "Corporate Events", description: "Purposeful gatherings designed around your organisation and audience.", details: "Conferences, team gatherings and business celebrations planned with a clear brief, thoughtful flow and reliable production coordination.", features: ["Event planning", "Guest journey", "Stage and production coordination", "Run of show"], image: photo("photo-1505373877841-8d25f7d46678"), enabled: true },
    { id: "birthdays", title: "Birthday Celebrations", description: "Personal celebrations with a little more room for imagination.", details: "From intimate dinners to lively milestone celebrations, we shape the theme, setting and flow around the person being celebrated.", features: ["Theme development", "Décor coordination", "Entertainment planning", "Event-day support"], image: photo("photo-1530103862676-de8c9debad1d"), enabled: true },
    { id: "concerts", title: "Concerts & Live Shows", description: "Live experiences shaped by the energy of the room and the show.", details: "We coordinate the planning and production details that help live performances feel considered from arrival to encore.", features: ["Production planning", "Stage coordination", "Show-flow planning", "Audience experience"], image: photo("photo-1506157786151-b8491531f063"), enabled: true },
    { id: "private", title: "Private Parties", description: "A welcoming setting for the moments worth gathering around.", details: "We help plan private celebrations with a clear point of view, personal touches and a smooth guest experience.", features: ["Creative direction", "Venue and layout planning", "Décor coordination", "Event-day support"], image: photo("photo-1492684223066-81342ee5ff30"), enabled: true },
    { id: "exhibitions", title: "Exhibition & Trade Shows", description: "Well-planned spaces that make it easier to meet, explore and connect.", details: "From floor flow to exhibitor coordination, we help organise the practical details behind engaging exhibition experiences.", features: ["Space planning", "Exhibitor coordination", "Visitor flow", "Production support"], image: photo("photo-1507504031003-b417219a0fde"), enabled: true },
    { id: "launches", title: "Product Launches", description: "A considered introduction for a product, service or new idea.", details: "We align the event format, reveal moment and guest experience with the story you want to tell.", features: ["Launch concept", "Guest experience", "Reveal planning", "Production coordination"], image: photo("photo-1511795409834-ef04bbd61622"), enabled: true },
    { id: "production", title: "Event Production & Decoration", description: "Atmosphere, staging and production details brought together with care.", details: "We coordinate event environments and production elements to create a cohesive experience for guests.", features: ["Stage and lighting coordination", "Décor planning", "Technical production", "On-site coordination"], image: photo("photo-1519167758481-83f550bb49b3"), enabled: true },
  ],
  events: [
    { id: "event-garden", title: "Ivory Garden Celebration", category: "Wedding", location: "Jalgaon, Maharashtra", description: "Illustrative wedding portfolio concept with warm lighting and an ivory-and-green palette.", image: photo("photo-1519741497674-611481863552") },
    { id: "event-forum", title: "Ideas in Motion", category: "Corporate", location: "Jalgaon, Maharashtra", description: "Illustrative corporate gathering concept focused on a clear stage view and welcoming guest flow.", image: photo("photo-1505373877841-8d25f7d46678") },
    { id: "event-evening", title: "A Celebration in Bloom", category: "Birthday", location: "Jalgaon, Maharashtra", description: "Illustrative birthday celebration concept with layered florals and an intimate evening mood.", image: photo("photo-1530103862676-de8c9debad1d") },
    { id: "event-live", title: "The Live Room", category: "Concert", location: "Jalgaon, Maharashtra", description: "Illustrative live-show concept featuring dramatic lighting and a shared audience experience.", image: photo("photo-1506157786151-b8491531f063") },
    { id: "event-table", title: "An Evening Together", category: "Private Celebration", location: "Jalgaon, Maharashtra", description: "Illustrative private dinner concept with an intimate table setting and soft candlelight.", image: photo("photo-1492684223066-81342ee5ff30") },
    { id: "event-expo", title: "Discovery & Design", category: "Exhibition", location: "Jalgaon, Maharashtra", description: "Illustrative exhibition concept with open visitor circulation and modular display areas.", image: photo("photo-1507504031003-b417219a0fde") },
  ],
  gallery: [
    { id: "gallery-1", title: "Ceremony in warm light", category: "Weddings", image: photo("photo-1519741497674-611481863552") },
    { id: "gallery-2", title: "A room for ideas", category: "Corporate", image: photo("photo-1505373877841-8d25f7d46678") },
    { id: "gallery-3", title: "A night to celebrate", category: "Celebrations", image: photo("photo-1530103862676-de8c9debad1d") },
    { id: "gallery-4", title: "On stage", category: "Entertainment", image: photo("photo-1506157786151-b8491531f063") },
    { id: "gallery-5", title: "An intimate table", category: "Celebrations", image: photo("photo-1492684223066-81342ee5ff30") },
    { id: "gallery-6", title: "An open floor", category: "Corporate", image: photo("photo-1507504031003-b417219a0fde") },
    { id: "gallery-7", title: "A golden-hour gathering", category: "Weddings", image: photo("photo-1511795409834-ef04bbd61622") },
    { id: "gallery-8", title: "A stage set for a moment", category: "Entertainment", image: photo("photo-1519167758481-83f550bb49b3") },
  ],
  testimonials: [
    { id: "testimonial-1", name: "Demo content", event: "Wedding celebration", quote: "This sample testimonial is illustrative only. Replace it with an approved client statement before publishing.", enabled: true },
    { id: "testimonial-2", name: "Demo content", event: "Corporate gathering", quote: "This sample testimonial is illustrative only. Replace it with an approved client statement before publishing.", enabled: true },
  ],
  enquiries: [],
  settings: {
    logoText: "RITZCRAFT",
    footerText: "Thoughtful planning. Distinctive experiences. Made for the moments that matter.",
    copyright: "Ritzcraft Events and Productions LLP",
    privacyPolicy: "Editable demo policy. Add your approved privacy notice and have it reviewed before publishing.",
    terms: "Editable demo terms. Add your approved terms and conditions and have them reviewed before publishing.",
  },
};