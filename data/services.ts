export type TreatmentRoom = "face" | "skin" | "laser" | "body" | "massage";

export interface TreatmentFaqItem {
  question: string;
  answer: string;
}

export interface PriceRow {
  label: string;
  time?: string;
  price: string;
}

export interface TreatmentItem {
  slug: string;
  name: string;
  room: TreatmentRoom;
  price: string;
  time: string;
  cardLine: string;
  about: string;
  image: string;
  alt: string;
  faqs: TreatmentFaqItem[];
  priceTable?: PriceRow[];
  menu?: PriceRow[];
}

export const ROOMS: {
  id: TreatmentRoom;
  label: string;
  line: string;
}[] = [
  {
    id: "face",
    label: "Face",
    line: "For lines, folds and lost volume.",
  },
  {
    id: "skin",
    label: "Skin",
    line: "For dull, congested or uneven skin.",
  },
  {
    id: "laser",
    label: "Laser",
    line: "For hair you're tired of shaving.",
  },
  {
    id: "body",
    label: "Body",
    line: "For the areas that won't shift.",
  },
  {
    id: "massage",
    label: "Massage",
    line: "For the knots you've been ignoring.",
  },
];

export const BEFORE_YOU_BOOK_DEFAULT =
  "For adults aged 18 and over. Tell us about allergies, health conditions, medicines, pregnancy or breastfeeding, skin infections, cold sores, and any recent sun, tanning or skin treatments.";

export const BEFORE_YOU_BOOK_FAT_FREEZING_EXTRA =
  "Tell us if you have a hernia, or a condition that makes you react to cold.";

export const BEFORE_YOU_BOOK_MASSAGE =
  "For adults aged 18 and over. Tell us about injuries, health conditions, blood clots, medicines, allergies and pregnancy.";

export function getBeforeYouBook(treatment: TreatmentItem): string[] {
  if (treatment.room === "massage") {
    return [BEFORE_YOU_BOOK_MASSAGE];
  }
  if (treatment.slug === "fat-freezing") {
    return [BEFORE_YOU_BOOK_DEFAULT, BEFORE_YOU_BOOK_FAT_FREEZING_EXTRA];
  }
  return [BEFORE_YOU_BOOK_DEFAULT];
}

export const TREATMENTS: TreatmentItem[] = [
  {
    slug: "lines-consultation",
    name: "Lines & Wrinkles Consultation",
    room: "face",
    price: "Ask us",
    time: "–",
    cardLine: "Talk it through first",
    about:
      "A consultation about lines and wrinkles. You'll discuss what bothers you and whether treatment is right for you.",
    image: "lines-consultation.jpg",
    alt: "Lines and Wrinkles Consultation at Skinhaus Stockport",
    faqs: [
      {
        question: "Do I have to go ahead?",
        answer: "No. Take all the time you need.",
      },
      {
        question: "Can I be treated the same day?",
        answer: "Your consultation comes first.",
      },
    ],
  },
  {
    slug: "dermal-fillers",
    name: "Dermal Fillers",
    room: "face",
    price: "from £70",
    time: "30 mins – 1 hr 15 mins",
    cardLine: "Subtle shape and volume",
    about: "A gel is injected to add volume, soften folds or define a feature.",
    image: "dermal-fillers.jpg",
    alt: "Dermal Fillers at Skinhaus Stockport",
    faqs: [
      {
        question: "Which areas can you treat?",
        answer: "We'll advise you at your consultation.",
      },
      {
        question: "How long does it last?",
        answer: "It varies by product, area and person.",
      },
      {
        question: "What are the risks?",
        answer:
          "Swelling and bruising are common. Lumps and infection can happen. Rarely, filler can block a blood vessel, causing skin damage or sight loss.",
      },
    ],
  },
  {
    slug: "deep-cleansing-facial",
    name: "Deep Cleansing Facial",
    room: "skin",
    price: "£55",
    time: "1 hr",
    cardLine: "For clogged, congested skin",
    about: "A thorough cleanse to lift away oil, dead skin and build-up.",
    image: "deep-cleansing-facial.jpg",
    alt: "Deep Cleansing Facial at Skinhaus Stockport",
    faqs: [
      {
        question: "Will I be red afterwards?",
        answer: "You may be a little pink for a short time.",
      },
      {
        question: "How often should I have one?",
        answer: "It depends on your skin. We'll advise you.",
      },
    ],
  },
  {
    slug: "chemical-peel",
    name: "Chemical Peel",
    room: "skin",
    price: "£99",
    time: "1 hr",
    cardLine: "For dull, uneven texture",
    about:
      "A peeling solution loosens the outer layer of skin so fresher skin can show.",
    image: "chemical-peel.jpg",
    alt: "Chemical Peel at Skinhaus Stockport",
    faqs: [
      {
        question: "Will my skin peel?",
        answer: "It may flake for several days, depending on the peel.",
      },
      {
        question: "Can I go in the sun?",
        answer: "Stay out of strong sun and wear a high SPF.",
      },
      {
        question: "What are the risks?",
        answer:
          "Redness, stinging and dryness are common. Burns, scarring and changes in skin colour can happen.",
      },
    ],
  },
  {
    slug: "face-peel",
    name: "Face Peel",
    room: "skin",
    price: "£99",
    time: "1 hr",
    cardLine: "For skin that needs a reset",
    about:
      "An exfoliating facial peel, chosen after we've looked at your skin.",
    image: "face-peel.jpg",
    alt: "Face Peel at Skinhaus Stockport",
    faqs: [
      {
        question: "How is it different from the chemical peel?",
        answer: "Ask us. We'll explain which one suits your skin.",
      },
      {
        question: "What are the risks?",
        answer:
          "Redness, dryness and flaking are common. Irritation and changes in skin colour can happen.",
      },
    ],
  },
  {
    slug: "bb-glow",
    name: "BB Glow Facial",
    room: "skin",
    price: "£109",
    time: "1 hr",
    cardLine: "For a more even-looking tone",
    about:
      "A treatment that uses a tinted serum to make skin tone look more even.",
    image: "bb-glow.jpg",
    alt: "BB Glow Facial at Skinhaus Stockport",
    faqs: [
      {
        question: "Does it replace make-up?",
        answer: "No, but some people choose to wear less.",
      },
      {
        question: "Does it last forever?",
        answer: "No, the tint fades.",
      },
      {
        question: "What are the risks?",
        answer:
          "Redness and sensitivity can happen. Allergic reaction, infection and uneven colour are possible.",
      },
    ],
  },
  {
    slug: "acne-facial",
    name: "Acne Facial",
    room: "skin",
    price: "£99",
    time: "1 hr",
    cardLine: "For breakout-prone skin",
    about:
      "A facial for skin that breaks out, planned around how your skin is on the day.",
    image: "acne-facial.jpg",
    alt: "Acne Facial at Skinhaus Stockport",
    faqs: [
      {
        question: "Will it cure my acne?",
        answer:
          "No facial can promise that. See a GP or pharmacist if your acne is painful, severe or scarring.",
      },
      {
        question: "Can I come during a breakout?",
        answer: "Tell us first and we'll advise you.",
      },
    ],
  },
  {
    slug: "laser-hair-removal",
    name: "Laser Hair Removal",
    room: "laser",
    price: "from £55, full body £199",
    time: "45 mins – 1 hr 15 mins",
    cardLine: "Less shaving, less stubble",
    about: "Laser light heats the hair root to slow regrowth.",
    image: "laser-epilation-hair-removal-therapy_1303-23487.avif",
    alt: "Laser Hair Removal at Skinhaus Stockport",
    faqs: [
      {
        question: "Is it permanent?",
        answer:
          "It reduces hair long term, but some can grow back and you may need top-ups.",
      },
      {
        question: "How many sessions will I need?",
        answer: "Usually a course. It depends on your hair, skin and the area.",
      },
      {
        question: "Does it work on all hair?",
        answer: "It works poorly on grey, white or very fair hair.",
      },
      {
        question: "What are the risks?",
        answer:
          "Redness and tenderness are common. Burns, blisters and changes in skin colour can happen.",
      },
    ],
  },
  {
    slug: "fat-freezing",
    name: "Fat Freezing (Cryolipolysis)",
    room: "body",
    price: "from £89",
    time: "1 hr 20 mins",
    cardLine: "For small pockets that won't shift",
    about:
      "Controlled cooling targets small areas of fat under the skin.",
    image: "fat-freezing.jpg",
    alt: "Fat Freezing (Cryolipolysis) at Skinhaus Stockport",
    priceTable: [
      { label: "1 area", price: "£89" },
      { label: "2 areas", price: "£158" },
      { label: "3 areas", price: "£227" },
      { label: "4 areas", price: "£296" },
      { label: "5 areas", price: "£365" },
      { label: "6 areas", price: "£434" },
      { label: "7 areas", price: "£503" },
      { label: "8 areas", price: "£572" },
    ],
    faqs: [
      {
        question: "Is it a weight loss treatment?",
        answer:
          "No. It targets small areas and doesn't replace healthy eating or exercise.",
      },
      {
        question: "When might I see a change?",
        answer: "Any change is gradual, over weeks to months.",
      },
      {
        question: "What are the risks?",
        answer:
          "Redness, swelling, bruising and numbness are common. Rarely, the treated fat can grow larger and firmer instead, which may need surgery.",
      },
    ],
  },
  {
    slug: "massage",
    name: "Classic Massage",
    room: "massage",
    price: "from £40",
    time: "30 mins – 1 hr 30 mins",
    cardLine: "Eight ways to switch off",
    about: "Choose the area or the style you need.",
    image: "massage.jpg",
    alt: "Classic Massage at Skinhaus Stockport",
    menu: [
      { label: "Deep Tissue", time: "1 hr – 1 hr 30 mins", price: "from £60" },
      { label: "Full Body", time: "1 hr – 1 hr 30 mins", price: "from £60" },
      {
        label: "Back, Neck & Shoulders",
        time: "30 mins – 1 hr",
        price: "from £45",
      },
      { label: "Back", time: "30 mins – 1 hr", price: "from £45" },
      { label: "Relaxing", time: "30 mins – 1 hr", price: "from £45" },
      { label: "Foot & Leg", time: "30 mins", price: "£45" },
      { label: "Face", time: "30 mins", price: "£40" },
      { label: "Hand & Arm", time: "30 mins", price: "£40" },
    ],
    faqs: [
      {
        question: "Which one should I choose?",
        answer:
          "Relaxing for lighter pressure, deep tissue for firmer pressure.",
      },
      {
        question: "Will it hurt?",
        answer: "Deep tissue can feel intense. Tell us and we'll ease off.",
      },
    ],
  },
  {
    slug: "sports-massage",
    name: "Sports Massage",
    room: "massage",
    price: "1 hr £60, 1 hr 30 mins £95",
    time: "1 hr – 1 hr 30 mins",
    cardLine: "For hard-working muscles",
    about:
      "Firm, focused massage for muscles that feel tight or overworked.",
    image: "sports-massage.jpg",
    alt: "Sports Massage at Skinhaus Stockport",
    faqs: [
      {
        question: "Do I need to be an athlete?",
        answer: "No.",
      },
      {
        question: "Will I be sore afterwards?",
        answer: "You may feel tender for a day or two.",
      },
    ],
  },
  {
    slug: "lymphatic-drainage",
    name: "Lymphatic Drainage Massage",
    room: "massage",
    price: "30 mins £45, 1 hr £60",
    time: "30 mins – 1 hr",
    cardLine: "Slow, light, rhythmic",
    about: "A gentle massage using light strokes.",
    image: "lymphatic-drainage.jpg",
    alt: "Lymphatic Drainage Massage at Skinhaus Stockport",
    faqs: [
      {
        question: "Does it hurt?",
        answer: "No, the pressure is very light.",
      },
      {
        question: "Who shouldn't have it?",
        answer:
          "Tell us first if you have a heart or kidney condition, a blood clot, an infection or cancer.",
      },
    ],
  },
];
