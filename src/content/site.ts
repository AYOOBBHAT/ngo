/**
 * Site content — edit this file to update public copy.
 * Only verified facts and confirmed service areas are stated as fact.
 * Placeholders are clearly marked with [ADD ...] or placeholder flags.
 */

export const org = {
  name: "Syeda Memorial Charitable Health Foundation",
  shortName: "SMCHF",
  location: "Kupwara, Jammu & Kashmir, India",
  locationShort: "Kupwara, Jammu & Kashmir",
  tagline:
    "Healthcare, education and support for families who need it most.",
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

export const services = [
  {
    id: "widows-families",
    number: "01",
    navLabel: "Widows & Single-Parent Families",
    title: "Support for Widows & Single-Parent Families",
    shortTitle: "Widows & Single-Parent Families",
    description:
      "Providing assistance and support to widows and single-parent families facing financial and social challenges.",
    href: "/#service-widows",
    image: "/images/service-widows.jpg",
    imageAlt:
      "Warm community and family moment — replace with foundation photography",
  },
  {
    id: "disabilities",
    number: "02",
    navLabel: "Persons with Disabilities",
    title: "Support for Persons with Disabilities",
    shortTitle: "Persons with Disabilities",
    description:
      "Supporting persons with disabilities with assistance aimed at helping them live with greater dignity, opportunity and independence.",
    href: "/#service-disability",
    image: "/images/service-disability.jpg",
    imageAlt:
      "Inclusive community participation — replace with foundation photography",
  },
  {
    id: "education",
    number: "03",
    navLabel: "Child Education",
    title: "Child Education Support",
    shortTitle: "Child Education",
    description:
      "Helping children from families in need access educational opportunities and continue their learning journey.",
    href: "/#service-education",
    image: "/images/service-education.jpg",
    imageAlt:
      "Children engaged in learning — replace with foundation photography",
  },
  {
    id: "cancer",
    number: "04",
    navLabel: "Cancer Patient Support",
    title: "Cancer Patient Support",
    shortTitle: "Cancer Patient Support",
    description:
      "Providing support to cancer patients and their families during challenging periods of treatment and care.",
    href: "/#service-cancer",
    image: "/images/service-cancer.jpg",
    imageAlt:
      "Compassionate healthcare support — replace with foundation photography",
  },
  {
    id: "marriage",
    number: "05",
    navLabel: "Marriage Assistance",
    title: "Marriage Assistance for Underprivileged Girls",
    shortTitle: "Marriage Assistance",
    description:
      "Supporting underprivileged girls and their families with marriage assistance when they face financial difficulties.",
    href: "/#service-marriage",
    image: "/images/service-marriage.jpg",
    imageAlt:
      "Culturally respectful celebration imagery — replace with foundation photography",
  },
] as const;

export const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  {
    label: "Our Work",
    href: "/#our-work",
    children: services.map((s) => ({
      label: s.navLabel,
      href: s.href,
    })),
  },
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
    description: "Working across healthcare, education, disability support and social welfare.",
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
    href: "/#donate",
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
      "Work with us to create meaningful initiatives across healthcare, education and family support.",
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
    "Syeda Memorial Charitable Health Foundation | Healthcare, Education & Family Support",
  description:
    "Syeda Memorial Charitable Health Foundation is a charitable trust based in Kupwara, Jammu & Kashmir — offering healthcare, education and support for families who need it most.",
  url: "https://example.com", // [ADD OFFICIAL SITE URL]
} as const;
