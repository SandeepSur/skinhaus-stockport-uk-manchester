export type ReviewCategory =
  | "face"
  | "skin"
  | "laser"
  | "body"
  | "massage"
  | "general";

export interface Review {
  author: string;
  categories: ReviewCategory[];
  text: string;
  note?: string;
}

export const REVIEWS: Review[] = [
  {
    author: "Valeria A.",
    categories: ["general"],
    text: "I've been a client since moving to Manchester and couldn't be happier with the service. Always professional, welcoming and attentive.",
  },
  {
    author: "Mia F.",
    categories: ["general"],
    text: "I have been going to Lisdalia for years now, and I honestly wouldn't go to anyone else.",
  },
  {
    author: "Tania V.",
    categories: ["laser"],
    text: "The best clinic for laser in Manchester I will be back for sure!",
  },
  {
    author: "Helio C.",
    categories: ["massage"],
    text: "I went a few months ago for massage with Thais. Loved it, had a few sessions and really helped my back and knees. I highly recommend.",
  },
  {
    author: "Natalia M.",
    categories: ["massage"],
    text: "Thais and Dalia - SKINHAUS is hands down the best place I've discovered in Manchester!",
  },
  {
    author: "Sheila A.",
    categories: ["general"],
    text: "I've been visiting Lisdalia and Thais for years, and I can honestly say the experience has always been exceptional.",
  },
  {
    author: "Paula T.",
    categories: ["general"],
    text: "The attention to detail and level of care are outstanding. You can tell how much passion and knowledge goes into everything they do.",
  },
  {
    author: "Sandra C.",
    categories: ["general"],
    text: "Lisdalia and Thais are extremely helpful and friendly.",
  },
  {
    author: "Sylwia Z.",
    categories: ["general"],
    text: "Exceptional service very professional and friendly staff",
  },
  {
    author: "Luan O.",
    categories: ["general"],
    text: "The best aesthetic clinic in Manchester!!",
    note: "Translated from Portuguese by Google",
  },
];
