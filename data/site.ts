export const SITE = {
  name: "Skinhaus Stockport",
  legalName: "Skinhaus Stockport",
  tagline:
    "Facials, laser hair removal, body treatments and massage under one roof in Stockport.",
  address: "85 Wellington Rd S, Stockport SK1 3SL",
  streetAddress: "85 Wellington Rd S",
  town: "Stockport",
  postalCode: "SK1 3SL",
  phone: "07435 533822",
  phoneHref: "tel:+447435533822",
  hours: "Mon–Fri 10am–6pm, Sat 10am–2pm, Sun closed",
  bookingUrl:
    "https://www.fresha.com/en-GB/a/skinhaus-stockport-stockport-85-85a-wellington-road-south-xyg1xbek",
  whatsapp: "",
  instagram: "",
  rating: {
    score: "5.0",
    count: "13",
    label: "5.0★ from 13 Google reviews",
    googleReviewsUrl: "",
  },
  nav: [
    { label: "Treatments", href: "/#treatments" },
    { label: "Prices", href: "/#prices" },
    { label: "Meet Lisdalia", href: "/#owner" },
    { label: "Reviews", href: "/#reviews" },
    { label: "Contact", href: "/#contact" },
  ],
  hero: {
    eyebrow: "Skin, laser and massage in Stockport",
    h1Line1: "Tired skin. Tight shoulders. Stubborn hair.",
    h1Line2: "Leave it all at the Haus.",
    sub: "Facials, laser hair removal, body treatments and massage under one roof, with a nurse prescriber on the team.",
    primaryCta: "Book online",
    secondaryCta: "Look around",
    ratingNote: "5.0★ from 13 Google reviews",
  },
  floorPlan: {
    heading: "Which room do you need?",
  },
  laserFeature: {
    heading: "Shave. Stubble. Repeat. Or don't.",
    text: "Laser hair removal targets hair at the root to reduce regrowth over a course of sessions. Choose one area or do the full body.",
    prices: ["From £55", "Full body £199"],
    quote: "I come here for my laser hair removal. And I love it.",
    quoteAuthor: "Tania V.",
    buttonText: "See laser hair removal",
    href: "/treatments/laser-hair-removal",
  },
  owner: {
    eyebrow: "The nurse behind Skinhaus",
    heading: "Meet Lisdalia.",
    paragraphs: [
      "Lisdalia started out as a beauty therapist in 2018, then qualified as an adult nurse in 2021. She has worked in the NHS and in dermatology, and is now a nurse prescriber specialising in aesthetics.",
      "She looks at your whole face or body before suggesting anything. You'll hear what could help, what won't, and what to expect afterwards. Then you decide.",
    ],
    facts: [
      "Nurse prescriber",
      "Facial harmonisation and body sculpting",
      "Speaks English and Portuguese",
    ],
    quote: "I trust her completely.",
    quoteAuthor: "Mia F.",
    buttonText: "Book with Lisdalia",
    thais: {
      heading: "And meet Thais.",
      text: "Thais is our beautician. Clients come to her for massage and keep coming back.",
      quote:
        "I went a few months ago for massage with Thais. Loved it, had a few sessions and really helped my back and knees.",
      quoteAuthor: "Helio C.",
    },
  },
  massageFeature: {
    heading: "Your shoulders aren't meant to be up there.",
    text: "Eight classic massages, plus sports massage and lymphatic drainage. From a quick 30 minutes to a full hour and a half.",
    buttonText: "See massages",
    href: "/treatments/massage",
  },
  bigQuote: {
    quote:
      "From the moment you walk through the door, you're welcomed with warmth and treated like family.",
    author: "Sheila A., Google review",
  },
  prices: {
    heading: "Every price. Up front.",
    note: "Your consultation comes first. We'll confirm the full price before you decide.",
  },
  howItWorks: {
    heading: "Come in. Settle in.",
    steps: [
      {
        number: "01",
        title: "Book",
        description: "choose a time on Fresha",
      },
      {
        number: "02",
        title: "Talk",
        description: "tell us what's bothering you",
      },
      {
        number: "03",
        title: "Treat",
        description: "only when you're happy to go ahead",
      },
      {
        number: "04",
        title: "Aftercare",
        description: "leave knowing what to do next",
      },
    ],
  },
  clinic: {
    quote: "Such a beautiful, welcoming and professional place.",
    quoteAuthor: "Paula T.",
  },
  faqs: [
    {
      question: "How do I book?",
      answer: "Book online through Fresha, or call us.",
    },
    {
      question: "Do I need a consultation?",
      answer: "Yes, before any injectable, laser, peel or body treatment.",
    },
    {
      question: "Where are you?",
      answer: "85 Wellington Road South, Stockport, SK1 3SL.",
    },
    {
      question: "Do you treat under-18s?",
      answer: "No. Our treatments are for adults aged 18 and over.",
    },
  ],
  finalCta: {
    heading: "The door's open.",
    primaryCta: "Book online",
    secondaryCta: "Call us",
  },
  footer: {
    note: "Individual results vary.",
  },
} as const;

export function getPhoneHref(): string {
  return SITE.phoneHref;
}

export function getBookingLink(): {
  href: string;
  target: "_blank";
  rel: "noopener noreferrer";
} {
  return {
    href: SITE.bookingUrl,
    target: "_blank",
    rel: "noopener noreferrer",
  };
}

export function getMapUrls(): {
  embedUrl: string;
  directionsUrl: string;
} {
  const encoded = encodeURIComponent(SITE.address);
  return {
    embedUrl: `https://www.google.com/maps?q=${encoded}&output=embed`,
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encoded}`,
  };
}

export function getClinicSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: SITE.legalName,
    telephone: SITE.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.streetAddress,
      addressLocality: SITE.town,
      postalCode: SITE.postalCode,
      addressCountry: "GB",
    },
    openingHours: ["Mo-Fr 10:00-18:00", "Sa 10:00-14:00"],
  };
}
