/**
 * Site content — edit this file to update public copy.
 * Only verified facts from registration documents are stated as fact.
 * Placeholders are clearly marked with [ADD ...] or placeholder flags.
 */

export const org = {
  name: "Syeda Memorial Charitable Health Foundation",
  shortName: "SMCHF",
  location: "Kupwara, Jammu & Kashmir, India",
  locationShort: "Kupwara, Jammu & Kashmir",
  tagline: "Healthcare with compassion. Hope within reach.",
} as const;

export const contactPlaceholders = {
  email: "[ADD OFFICIAL EMAIL]",
  phone: "[ADD OFFICIAL PHONE]",
  social: {
    facebook: "[ADD SOCIAL LINKS]",
    instagram: "[ADD SOCIAL LINKS]",
    twitter: "[ADD SOCIAL LINKS]",
  },
} as const;

export const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Our Work", href: "/#purpose" },
  { label: "Healthcare", href: "/#healthcare" },
  { label: "Get Involved", href: "/#get-involved" },
  { label: "Contact", href: "/#contact" },
] as const;

export const trustPoints = [
  {
    title: "Registered Trust",
    description: "Registered through the Sub Registrar Office, Kupwara.",
  },
  {
    title: "Charitable Health Foundation",
    description: "Established to advance charitable healthcare and community support.",
  },
  {
    title: "Kupwara, Jammu & Kashmir",
    description: "Rooted in service to communities in and around Kupwara.",
  },
  {
    title: "Community-focused mission",
    description: "Guided by compassion, dignity, and accessible care.",
  },
] as const;

export const purposeAreas = [
  {
    number: "01",
    title: "Healthcare",
    description:
      "Supporting charitable healthcare initiatives so care can reach people with greater dignity and accessibility.",
  },
  {
    number: "02",
    title: "Community Support",
    description:
      "Working alongside communities to strengthen wellbeing and create pathways to help when it is needed most.",
  },
  {
    number: "03",
    title: "Human Dignity",
    description:
      "Centering every effort on respect — ensuring support is offered with warmth, fairness, and humanity.",
  },
] as const;

export const impactPlaceholders = [
  {
    id: "people",
    label: "People",
    value: "Add impact number",
    hint: "Add number of people supported",
    image: "/images/people.jpg",
    imageAlt: "Healthcare professional providing care — replace with foundation photography",
  },
  {
    id: "healthcare",
    label: "Healthcare",
    value: "Add initiatives completed",
    hint: "Add healthcare initiatives completed",
    image: "/images/care.jpg",
    imageAlt: "Medical care setting — replace with foundation photography",
  },
  {
    id: "community",
    label: "Community",
    value: "Add community reach",
    hint: "Add community programmes or reach",
    image: "/images/community.jpg",
    imageAlt: "People supporting one another — replace with foundation photography",
  },
] as const;

export const involveCards = [
  {
    id: "donate",
    title: "Donate",
    description: "Help support the foundation's charitable work.",
    cta: "Support Us",
    href: "/#contact",
  },
  {
    id: "volunteer",
    title: "Volunteer",
    description: "Give your time, skills and energy to the community.",
    cta: "Volunteer",
    href: "/#contact",
  },
  {
    id: "partner",
    title: "Partner",
    description:
      "Work with us to create meaningful healthcare and community initiatives.",
    cta: "Partner With Us",
    href: "/#contact",
  },
] as const;

/** Public-safe transparency details only — no personal/sensitive document data. */
export const transparency = {
  trustName: "Syeda Memorial Charitable Health Foundation",
  location: "Kupwara, Jammu & Kashmir",
  registration: "Trust registration documentation available",
  verification: "CID J&K non-involvement certificate available",
  notes:
    "Official registration was processed through the Sub Registrar Office, Kupwara. Sensitive personal details from registration materials are not published on this website.",
} as const;

export const seo = {
  title:
    "Syeda Memorial Charitable Health Foundation | Healthcare & Community Service",
  description:
    "Syeda Memorial Charitable Health Foundation is a charitable trust based in Kupwara, Jammu & Kashmir, working to support healthcare and community wellbeing.",
  url: "https://example.com", // [ADD OFFICIAL SITE URL]
} as const;
