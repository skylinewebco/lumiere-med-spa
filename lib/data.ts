// Central mock data for Lumière Med Spa. No backend — everything is static.

export const SITE = {
  name: "Lumière Med Spa",
  tagline: "Refined aesthetics, effortless glow.",
  phone: "(480) 555-0142",
  phoneHref: "tel:+14805550142",
  email: "hello@lumieremedspa.com",
  address: "7014 E Camelback Rd, Suite 210",
  city: "Scottsdale, AZ 85251",
  hours: [
    { day: "Monday – Thursday", time: "9:00 AM – 7:00 PM" },
    { day: "Friday", time: "9:00 AM – 6:00 PM" },
    { day: "Saturday", time: "10:00 AM – 4:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    tiktok: "https://tiktok.com",
  },
};

/*
  Background videos are self-hosted (H.264 MP4, yuv420p, audio stripped, in
  /public/video) so they play reliably everywhere — including iOS Safari — with
  no hotlink/CORS fragility. Posters are extracted stills shown while the clip
  loads. hero = sunlit treatment room with floating petals; ritual = candle-lit
  serum pour.
*/
export const VIDEO = {
  hero: "/video/hero.mp4",
  heroPoster: "/video/hero-poster.jpg",
  ritual: "/video/ritual.mp4",
  ritualPoster: "/video/ritual-poster.jpg",
};

export type Service = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: string;
  duration: string;
  image: string;
  highlights: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "botox",
    name: "Botox & Neuromodulators",
    tagline: "Soften lines, keep your expression",
    description:
      "Precision-placed injections that relax the muscles behind forehead lines, crow's feet, and frown creases. Administered by our nurse injectors for a smooth, natural, never-frozen result.",
    price: "From $12 / unit",
    duration: "30 min",
    image: "/images/services/botox.jpg",
    highlights: ["FDA-approved", "No downtime", "Results in 3–7 days"],
  },
  {
    slug: "dermal-fillers",
    name: "Dermal Fillers",
    tagline: "Restore volume and definition",
    description:
      "Hyaluronic-acid fillers that replenish lost volume in the cheeks, lips, and jawline. We sculpt with a light hand for balance that looks like the best version of you.",
    price: "From $650 / syringe",
    duration: "45 min",
    image: "/images/services/fillers.jpg",
    highlights: ["Instant results", "Reversible", "Custom-mapped"],
  },
  {
    slug: "laser-hair-removal",
    name: "Laser Hair Removal",
    tagline: "Smooth skin, permanently",
    description:
      "Medical-grade diode laser that targets the follicle for lasting reduction on the face and body. Comfortable, fast, and safe for a wide range of skin tones.",
    price: "From $99 / session",
    duration: "20–60 min",
    image: "/images/services/laser.jpg",
    highlights: ["All skin tones", "Cooling tip", "Packages available"],
  },
  {
    slug: "hydrafacial",
    name: "HydraFacial",
    tagline: "Deep clean, instant radiance",
    description:
      "A three-step resurfacing treatment that cleanses, extracts, and floods the skin with hydrating serums. The red-carpet glow with zero irritation and zero downtime.",
    price: "From $199",
    duration: "50 min",
    image: "/images/services/hydrafacial.jpg",
    highlights: ["Zero downtime", "Instant glow", "Every skin type"],
  },
  {
    slug: "microneedling",
    name: "Microneedling with PRP",
    tagline: "Rebuild collagen from within",
    description:
      "Fine needles create micro-channels that trigger your skin's natural repair, refining texture, pores, and scarring. Enhanced with your own platelet-rich plasma for accelerated results.",
    price: "From $350",
    duration: "60 min",
    image: "/images/services/microneedling.jpg",
    highlights: ["Collagen boost", "Scar softening", "Series of 3 advised"],
  },
  {
    slug: "chemical-peels",
    name: "Chemical Peels",
    tagline: "Reveal fresh, even-toned skin",
    description:
      "Custom-blended acid peels that dissolve dull surface cells to reveal brighter, clearer skin beneath. Tailored in strength to your goals, from a light refresh to deep renewal.",
    price: "From $175",
    duration: "40 min",
    image: "/images/atmosphere/glow.jpg",
    highlights: ["Brightens tone", "Fades pigment", "Customized strength"],
  },
];

export type TeamMember = {
  name: string;
  role: string;
  credentials: string;
  bio: string;
  image: string;
};

export const TEAM: TeamMember[] = [
  {
    name: "Dr. Elise Marchand",
    role: "Medical Director",
    credentials: "MD, Board-Certified Dermatologist",
    bio: "With 18 years in aesthetic medicine, Dr. Marchand founded Lumière to blend clinical rigor with an unhurried, luxurious experience.",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Sofia Reyes",
    role: "Lead Nurse Injector",
    credentials: "RN, BSN, Certified Aesthetic Injector",
    bio: "Sofia is known for her feather-light touch and an artist's eye for facial balance and natural proportion.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Maya Chen",
    role: "Master Aesthetician",
    credentials: "LE, Certified Laser Specialist",
    bio: "A HydraFacial and resurfacing expert, Maya builds skincare rituals that clients keep coming back for.",
    image:
      "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "James Okafor",
    role: "Patient Care Coordinator",
    credentials: "Aesthetic Consultant",
    bio: "James makes every visit seamless, from your first consultation to your follow-up glow check.",
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  city: string;
  treatment: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "I finally look as rested as I feel. The team read my face perfectly — subtle, natural, exactly what I hoped for.",
    name: "Amanda R.",
    city: "Phoenix, AZ",
    treatment: "Botox & Filler",
  },
  {
    quote:
      "The HydraFacial gave me the kind of glow I usually only get on vacation. The space feels like a five-star hotel.",
    name: "Priya N.",
    city: "Scottsdale, AZ",
    treatment: "HydraFacial",
  },
  {
    quote:
      "Six sessions of laser and I've thrown away my razor for good. Painless and worth every penny.",
    name: "Chelsea M.",
    city: "Tempe, AZ",
    treatment: "Laser Hair Removal",
  },
  {
    quote:
      "My acne scars have faded more than I thought possible. Maya explained every step and I never felt rushed.",
    name: "Daniel K.",
    city: "Mesa, AZ",
    treatment: "Microneedling",
  },
];

export type GalleryImage = {
  src: string;
  alt: string;
  span: "tall" | "wide" | "normal";
};

export const GALLERY: GalleryImage[] = [
  {
    src: "/images/atmosphere/products.jpg",
    alt: "Premium skincare products arranged on a marble counter",
    span: "tall",
  },
  {
    src: "/images/services/hydrafacial.jpg",
    alt: "HydraFacial treatment gliding over dewy, glowing skin",
    span: "normal",
  },
  {
    src: "/video/hero-poster.jpg",
    alt: "Sunlit treatment room with a petal-filled water bowl",
    span: "wide",
  },
  {
    src: "/images/services/botox.jpg",
    alt: "Precise Botox treatment being administered to a relaxed client",
    span: "normal",
  },
  {
    src: "/images/atmosphere/glow.jpg",
    alt: "Close-up of luminous, radiant skin after treatment",
    span: "tall",
  },
  {
    src: "/images/services/laser.jpg",
    alt: "Medical-grade laser hair removal in progress",
    span: "normal",
  },
  {
    src: "/video/ritual-poster.jpg",
    alt: "Candle-lit serum ritual with warm golden light",
    span: "wide",
  },
  {
    src: "/images/services/fillers.jpg",
    alt: "Aesthetic clinician mapping facial proportions for dermal filler",
    span: "normal",
  },
  {
    src: "/images/atmosphere/room.jpg",
    alt: "Serene treatment room bathed in soft, warm light",
    span: "tall",
  },
];

export type BeforeAfter = {
  before: string;
  after: string;
  label: string;
};

// Illustrative radiance visualizations (same model, simulated dull → radiant).
export const BEFORE_AFTER: BeforeAfter[] = [
  {
    before: "/images/before-after/ba1-before.jpg",
    after: "/images/before-after/ba1-after.jpg",
    label: "Radiance & Glow",
  },
  {
    before: "/images/before-after/ba2-before.jpg",
    after: "/images/before-after/ba2-after.jpg",
    label: "Tone & Texture",
  },
];

export const WHY_US = [
  {
    title: "Physician-Led Care",
    body: "Every treatment plan is overseen by a board-certified dermatologist — safety and artistry in equal measure.",
    icon: "shield",
  },
  {
    title: "Natural, Tailored Results",
    body: "We map your unique features and enhance them. No templates, no overdone looks — just you, refreshed.",
    icon: "sparkle",
  },
  {
    title: "A Calm, Private Space",
    body: "Our Scottsdale studio is designed like a sanctuary. Unhurried appointments, quiet luxury throughout.",
    icon: "leaf",
  },
  {
    title: "Advanced Technology",
    body: "Medical-grade devices and premium products, continually updated to the latest evidence-based standards.",
    icon: "beam",
  },
];

export const TIME_SLOTS = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:30 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:30 PM",
];

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];
