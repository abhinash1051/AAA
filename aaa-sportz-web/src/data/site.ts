import videoSources from "./video-sources.json";

/* ------------------------------------------------------------------ */
/* Company                                                             */
/* ------------------------------------------------------------------ */
export const COMPANY = {
  name: "AAA Sportz",
  legal: "AAA Creative Solutions Pvt. Ltd.",
  tagline: "The team behind India’s biggest sporting moments.",
  since: 2009,
  phone: "+91 9953 250 306",
  phoneHref: "tel:+919953250306",
  email: "info@aaasportz.com",
  hours: "Mon – Fri · 9am to 5pm",
  offices: [
    { city: "Noida", kind: "Corporate Office", address: "Plot No 2, Ground Floor, Hoshiyarpur, Sector 51, Noida, U.P. – 201304" },
    { city: "New Delhi", kind: "Registered Office", address: "99 G, H-Block, Phase 6, Aayanagar, New Delhi – 110047" },
    { city: "Kolkata", kind: "Office & Workshop", address: "East India operations and fabrication workshop" },
    { city: "Patna", kind: "Office", address: "Regional operations base" },
  ],
  socials: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "YouTube", href: "#" },
    { label: "Facebook", href: "#" },
  ],
} as const;

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/journey", label: "Journey" },
  { href: "/contact", label: "Contact" },
] as const;

/* ------------------------------------------------------------------ */
/* Videos                                                              */
/* ------------------------------------------------------------------ */
export type VideoId = (typeof videoSources)[number]["id"];

export interface Video {
  id: string;
  title: string;
  sport: string;
  year: string;
  loop: string;
  /** lighter encode of the loop for phones */
  loopSmall: string;
  full: string;
  poster: string;
}

export const VIDEOS: Record<string, Video> = Object.fromEntries(
  videoSources.map((v) => [
    v.id,
    {
      id: v.id,
      title: v.title,
      sport: v.sport,
      year: v.year,
      loop: `/videos/${v.id}/loop.mp4`,
      loopSmall: `/videos/${v.id}/loop-sm.mp4`,
      full: `/videos/${v.id}/full.mp4`,
      poster: `/videos/${v.id}/poster.jpg`,
    },
  ]),
);

export const video = (id: string): Video => {
  const v = VIDEOS[id];
  if (!v) throw new Error(`Unknown video id: ${id}`);
  return v;
};

/** Videos shown in the 3D hero: index 0 sits in the centre. */
export const HERO_VIDEOS = [
  "showreel",
  "mumbai-marathon-26",
  "india-open-26",
  "basketball-24",
  "hockey-24",
  "pgti-golf-25",
  "sepaktakraw-25",
  "pfc-isl-24",
  "delhi-marathon-24",
] as const;

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */
export interface Service {
  no: string;
  slug: string;
  title: string;
  body: string;
  tags: string[];
  video: string;
}

export const SERVICES: Service[] = [
  { no: "01", slug: "venue-management", title: "Venue Management", body: "Site selection, venue booking, layout design, seating, vendor coordination and full on-site management from setup to teardown.", tags: ["Site Selection", "Logistics", "Vendor Coordination", "On-site Ops"], video: "hockey-24" },
  { no: "02", slug: "security-safety", title: "Security & Safety", body: "Safety protocols, crowd-flow planning, accreditation and medical readiness that safeguard athletes, fans and staff.", tags: ["Crowd Flow", "Accreditation", "Medical Readiness", "Risk Audits"], video: "mumbai-marathon-26" },
  { no: "03", slug: "sports-branding", title: "Sports Branding", body: "Branding strategy and fabrication — from stadium dressing and hoardings to full property identity systems.", tags: ["Stadium Dressing", "Hoardings", "Property Identity", "Fabrication"], video: "india-open-26" },
  { no: "04", slug: "match-entertainment", title: "Match Entertainment", body: "Pre-match acts, half-time shows, drum lines, DJs, mascots and choreographed sequences built around the game clock.", tags: ["Half-time Shows", "Performers", "Mascots", "Choreography"], video: "pfc-isl-24" },
  { no: "05", slug: "audio-visual", title: "Audio Visual", body: "LED, sound reinforcement, broadcast-ready power and show control that make every seat feel front row.", tags: ["LED & Screens", "Sound", "Show Control", "Power & Rigging"], video: "basketball-24" },
  { no: "06", slug: "fan-engagement", title: "Fan Engagement", body: "Fan parks, activations, virtual batting zones, cheer-o-meters and 360° booths that turn viewers into participants.", tags: ["Fan Parks", "Activations", "Virtual Zones", "360° Booths"], video: "bhaichung-10-25" },
  { no: "07", slug: "hospitality", title: "Hospitality", body: "VIP lounges, players and officials areas, F&B curation and guest journeys designed for distinguished attendees.", tags: ["VIP Lounges", "Guest Journey", "F&B", "Player Areas"], video: "pgti-golf-25" },
  { no: "08", slug: "overlays", title: "Overlays", body: "Pitches, perimeter boards, dugouts, goal posts, mats and arena systems — engineered, transported and installed to spec.", tags: ["Pitch Systems", "Perimeter Boards", "Dugouts", "Arena Build"], video: "sepaktakraw-25" },
  { no: "09", slug: "event-collaterals", title: "Event Collaterals", body: "Signage, wayfinding, print and merchandise that communicate clearly and reinforce brand presence.", tags: ["Signage", "Wayfinding", "Print", "Merchandise"], video: "india-open-25" },
  { no: "10", slug: "transportation", title: "Transportation", body: "Fleet planning and movement control for teams, officials, artists and fans — routes locked to the event clock.", tags: ["Fleet Planning", "Team Movement", "Artist Logistics", "Route Control"], video: "delhi-marathon-24" },
  { no: "11", slug: "pr-media", title: "PR & Media", body: "Press operations, media zones, mixed-zone builds, content capture and amplification across broadcast and social.", tags: ["Press Ops", "Media Zones", "Content Capture", "Amplification"], video: "pfc-bts-24" },
];

/* ------------------------------------------------------------------ */
/* Work — every project here has real footage                          */
/* ------------------------------------------------------------------ */
export interface Project {
  slug: string;
  title: string;
  sport: string;
  year: string;
  client: string;
  summary: string;
  intro: string;
  scope: string[];
  kpis: [string, string][];
  videos: string[];
}

export const PROJECTS: Project[] = [
  {
    slug: "tata-mumbai-marathon-2026", title: "Tata Mumbai Marathon", sport: "Marathon", year: "2026", client: "Procam International",
    summary: "Route branding, overlays and city-wide infrastructure for Asia's largest marathon.",
    intro: "From route branding across Mumbai to start/finish infrastructure and city dressing, AAA Sportz supports one of the world's largest mass-participation running events across multiple editions.",
    scope: ["Route branding & gantries", "Start / finish infrastructure", "City dressing & wayfinding", "Overlays and barricading", "Crew & volunteer management"],
    kpis: [["42.195", "km of route dressing"], ["3", "Editions supported"], ["05:00", "Call-time start"]],
    videos: ["mumbai-marathon-26"],
  },
  {
    slug: "india-open-2026", title: "India Open Badminton", sport: "Badminton", year: "2026", client: "Badminton Association of India",
    summary: "World Tour presentation standards across courts, arena and broadcast.",
    intro: "Venue overlays, arena dressing and match presentation for India's flagship BWF World Tour event — engineered to federation and broadcast specification.",
    scope: ["Court and arena overlays", "Match presentation & branding", "Lighting and AV coordination", "Media and mixed-zone builds"],
    kpis: [["BWF", "World Tour standard"], ["Global", "Broadcast"], ["Zero", "Re-work tolerance"]],
    videos: ["india-open-26"],
  },
  {
    slug: "india-open-2025", title: "India Open Badminton", sport: "Badminton", year: "2025", client: "Badminton Association of India",
    summary: "Arena dressing and field-of-play delivery for the 2025 edition.",
    intro: "A second consecutive edition of arena build, branding and in-venue presentation for the India Open — refined from the year before and delivered under broadcast scrutiny.",
    scope: ["Arena dressing", "Field-of-play branding", "Signage & wayfinding", "Media zones"],
    kpis: [["2", "Films"], ["Full", "Arena dressing"], ["Broadcast", "Ready"]],
    videos: ["india-open-25", "bai-snippet-25"],
  },
  {
    slug: "india-open-2024", title: "India Open Badminton", sport: "Badminton", year: "2024", client: "Badminton Association of India",
    summary: "Badminton presentation and arena operations.",
    intro: "Court presentation, arena branding and match-day operations for the India Open 2024.",
    scope: ["Court presentation", "Arena branding", "Match-day operations"],
    kpis: [["2", "Films"], ["Indoor", "Arena build"], ["Full", "Venue dressing"]],
    videos: ["india-open-24", "bai-24"],
  },
  {
    slug: "fiba-india-vs-iran-2024", title: "FIBA Qualifiers · India vs Iran", sport: "Basketball", year: "2024", client: "FIBA / Basketball Federation of India",
    summary: "International basketball presentation and arena dressing.",
    intro: "Arena dressing, court presentation and match operations for FIBA Asia Cup Qualifiers — delivered to international federation presentation standards.",
    scope: ["Court presentation", "Arena dressing", "Match operations", "Broadcast coordination"],
    kpis: [["FIBA", "Standard"], ["International", "Fixture"], ["Indoor", "Arena build"]],
    videos: ["basketball-24"],
  },
  {
    slug: "hockey-india-vs-germany-2024", title: "Hockey · India vs Germany", sport: "Hockey", year: "2024", client: "Hockey India",
    summary: "Bilateral international hockey series — venue, branding and match presentation.",
    intro: "Venue management, pitch-side branding and match presentation for the India vs Germany bilateral hockey series.",
    scope: ["Venue management", "Pitch-side branding", "Match presentation", "Spectator experience"],
    kpis: [["International", "Bilateral series"], ["Floodlit", "Match nights"], ["Full", "Branding kit"]],
    videos: ["hockey-24"],
  },
  {
    slug: "pgti-golf-greater-noida-2025", title: "PGTI Golf · Greater Noida", sport: "Golf", year: "2025", client: "Professional Golf Tour of India",
    summary: "Course branding, hospitality and tournament infrastructure.",
    intro: "Course-side branding, hospitality builds and tournament infrastructure for a PGTI event in Greater Noida.",
    scope: ["Course branding", "Hospitality", "Scoreboards & signage", "Spectator flow"],
    kpis: [["18", "Holes dressed"], ["Pro", "Tour event"], ["Full", "Hospitality build"]],
    videos: ["pgti-golf-25"],
  },
  {
    slug: "sepaktakraw-world-cup-2025", title: "Sepaktakraw World Cup", sport: "Sepaktakraw", year: "2025", client: "Sepaktakraw Federation of India",
    summary: "World Cup arena build, branding and games operations.",
    intro: "Arena overlays, branding and games operations for an international Sepaktakraw World Cup.",
    scope: ["Arena overlays", "Games branding", "Games operations", "Ceremonies"],
    kpis: [["World", "Cup event"], ["Multi-nation", "Teams"], ["Indoor", "Arena build"]],
    videos: ["sepaktakraw-25"],
  },
  {
    slug: "punjab-fc-isl-2024", title: "Punjab FC · ISL", sport: "Football", year: "2024", client: "Punjab FC",
    summary: "Indian Super League match days — on the pitch and behind the scenes.",
    intro: "Home match-day delivery for Punjab FC in the Indian Super League: venue dressing, fan engagement, match entertainment and the crew work that happens long before kick-off.",
    scope: ["Venue dressing", "Match-day operations", "Fan engagement", "Match entertainment"],
    kpis: [["ISL", "League football"], ["2", "Films"], ["Home", "Match days"]],
    videos: ["pfc-isl-24", "pfc-bts-24"],
  },
  {
    slug: "delhi-marathon-2024", title: "Delhi Marathon", sport: "Marathon", year: "2024", client: "Procam International",
    summary: "Route dressing, start/finish infrastructure and city-scale logistics.",
    intro: "Route dressing, start and finish infrastructure and city-scale logistics for one of Delhi's landmark running events.",
    scope: ["Route infrastructure", "Start / finish build", "City permissions interface", "Crew and volunteer ops"],
    kpis: [["City-scale", "Logistics"], ["Dawn", "Start"], ["Full", "Route branding"]],
    videos: ["delhi-marathon-24"],
  },
  {
    slug: "bhaichungs-10-2025", title: "Bhaichung's 10", sport: "Football", year: "2025", client: "Event partner",
    summary: "Event production, branding and fan experience.",
    intro: "Event production, branding and fan experience delivered end to end by the AAA Sportz crew.",
    scope: ["Event production", "Branding", "Fan experience"],
    kpis: [["2025", "Edition"], ["End-to-end", "Delivery"]],
    videos: ["bhaichung-10-25"],
  },
  {
    slug: "pilibhit-roar-2024", title: "Pilibhit Roar", sport: "Live Event", year: "2024", client: "Event partner",
    summary: "Large-format live event production.",
    intro: "Site build, production and on-ground operations for a large-format live event in Pilibhit.",
    scope: ["Site build", "Production", "On-ground operations"],
    kpis: [["2024", "Edition"], ["Outdoor", "Site build"]],
    videos: ["pilibhit-24"],
  },
  {
    slug: "perno-vizag-2024", title: "Perno · Vizag", sport: "Live Event", year: "2024", client: "Event partner",
    summary: "Event build and branding in Visakhapatnam.",
    intro: "Event build, branding and operations in Visakhapatnam.",
    scope: ["Event build", "Branding", "Operations"],
    kpis: [["Vizag", "Location"], ["2024", "Edition"]],
    videos: ["perno-vizag-24"],
  },
];

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);

/** Properties delivered without footage on hand — shown as a typographic archive. */
export const ARCHIVE = [
  { title: "TATA IPL Fan Parks", year: "2015 — 2026", note: "50 cities · 23 states in the 2025 season" },
  { title: "BWF World Championships", year: "2026", note: "Venue overlays & match presentation" },
  { title: "Khelo India Games", year: "2020 — 2024", note: "University & Youth Games, multi-venue ops" },
  { title: "Travis Scott · Post Malone Live", year: "2025", note: "Stadium-scale live music operations" },
  { title: "IPL · Lucknow Super Giants", year: "2023", note: "Home-venue dressing & fan engagement" },
  { title: "Legends League Cricket", year: "2023", note: "Stadium dressing & match presentation" },
  { title: "Tata Steel Kolkata Marathon", year: "2022", note: "Route branding & gantries" },
  { title: "Pro Kabaddi League", year: "2018", note: "Arena build & match entertainment" },
  { title: "ISL · HIL · LaLiga", year: "2016", note: "League venue dressing & operations" },
  { title: "IITF — Income Tax Department", year: "2011", note: "Bronze Medal winning pavilion" },
];

/* ------------------------------------------------------------------ */
/* Journey                                                             */
/* ------------------------------------------------------------------ */
export const JOURNEY = [
  { year: "2009", title: "The beginning", items: ["AAA Creative Solutions Pvt. Ltd. incorporated", "First sports property — Game On India"] },
  { year: "2010", title: "Public sector consulting", items: ["Consulting engagement for the Income Tax Department"] },
  { year: "2011", title: "Bronze at IITF", items: ["Income Tax Department wins Bronze Medal at IITF", "Pavilion consulted and delivered by AAA"] },
  { year: "2016", title: "League scale", items: ["Indian Super League", "Hockey India League", "LaLiga", "IPL Fan Park"] },
  { year: "2018", title: "Multi-property year", items: ["Premier Badminton League", "Pro Kabaddi League", "IPL Fan Park"] },
  { year: "2020", title: "National games", items: ["IPL Fan Park", "Khelo India University Games — Guwahati", "Airtel Delhi Half Marathon"] },
  { year: "2022", title: "Return to mass events", items: ["Khelo India University Games — Madhya Pradesh", "Vedanta Delhi Marathon", "Tata Steel Kolkata Marathon"] },
  { year: "2023", title: "Cricket & franchise", items: ["Legends League Cricket", "IPL — Lucknow Super Giants", "TCS Bangalore Marathon"] },
  { year: "2024", title: "International standard", items: ["Tata Mumbai Marathon", "Khelo India Youth Games — Guwahati", "FIBA Asia Cup Qualifiers", "Hockey · India vs Germany"] },
  { year: "2025", title: "Stadium-scale live", items: ["Travis Scott Live in India", "Post Malone Live in India", "Sepaktakraw World Cup", "PGTI Golf · Greater Noida"] },
  { year: "2026", title: "World championship year", items: ["BWF World Championships", "India Open Badminton", "Tata Mumbai Marathon — route branding"] },
];

export const CLIENTS = [
  "BCCI · TATA IPL", "Khelo India", "Tata Mumbai Marathon", "Vedanta Delhi Marathon", "Indian Super League",
  "Hockey India League", "Pro Kabaddi League", "LaLiga", "BWF World Championships", "FIBA Asia Cup",
  "Premier Badminton League", "Lucknow Super Giants", "Legends League Cricket", "Tata Steel Kolkata Marathon",
  "TCS Bangalore Marathon", "India Open Badminton", "PGTI", "Punjab FC",
];

export const SPORTS = ["Cricket", "Football", "Badminton", "Marathon", "Hockey", "Basketball", "Golf", "Kabaddi", "Sepaktakraw", "Live Music"];

export const STATS = [
  { value: 17, suffix: "", label: "Years delivering sport since 2009" },
  { value: 500, suffix: "+", label: "Events built, branded and run" },
  { value: 50, suffix: "", label: "Cities in a single IPL Fan Park season" },
  { value: 4500, suffix: " sq.ft", label: "In-house fabrication workshops" },
];
