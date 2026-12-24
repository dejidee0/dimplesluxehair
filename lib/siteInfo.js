// lib/siteInfo.js
// Single source of truth for business facts shown on the site and given to the
// "Sleek by Dimples" chatbot. Change a value here and every page picks it up.

export const BUSINESS = {
  name: "Dimplesluxe",
  tagline: "The Hair Destination",
  email: "dimplesluxe@gmail.com",
  instagramHandle: "dimplesluxe",
  instagramUrl: "https://www.instagram.com/dimplesluxe/",
  country: "United Kingdom",
};

export const DELIVERY = {
  standardPrice: 4.5,
  standardLabel: "£4.50",
  standardTime: "4–8 working days",
  expressPrice: 9.99,
  expressLabel: "£9.99",
  expressTime: "1–2 working days",
};

export const RETURNS_DAYS = 30;

// Current pre-order campaign (from the DimplesLuxe Pre-Order Policy)
export const PREORDER = {
  href: "/pre-order-policy",
  closes: "7th January 2027 at 11:59 PM (UK time)",
  workingDays: 15,
  estimatedDelivery: "28th January 2027",
};

export const CATEGORIES = [
  { name: "Body wave bundles", slug: "body-waves", href: "/products?category=body-waves", blurb: "Soft S-shaped waves with natural luster and everyday volume." },
  { name: "Curly bundles", slug: "curly-bundles", href: "/products?category=curly-bundles", blurb: "Defined, bouncy curls with full density." },
  { name: "Straight bundles", slug: "straight-bundles", href: "/products?category=straight-bundles", blurb: "Sleek, silky straight hair that lies flat and swings." },
  { name: "Crochet hair", slug: "crochet-hair", href: "/products?category=crochet-hair", blurb: "Pre-looped crochet hair for quick, low-tension protective installs." },
];

export const FAQS = [
  {
    question: "How much is delivery and how long does it take?",
    answer: `Standard UK delivery is ${DELIVERY.standardLabel} and usually arrives in ${DELIVERY.standardTime}. Express UK delivery is ${DELIVERY.expressLabel} and arrives in ${DELIVERY.expressTime}. All orders are tracked.`,
  },
  {
    question: "Do you ship internationally?",
    answer: "Yes, we ship worldwide with tracked delivery. International costs and delivery times depend on the destination and are confirmed before you pay.",
  },
  {
    question: "Is your hair 100% human hair?",
    answer: "Yes. Our bundles and crochet hair are 100% human hair, so they can be washed, heat-styled and coloured like your own hair.",
  },
  {
    question: "What is your return policy?",
    answer: `You can return unused hair within ${RETURNS_DAYS} days of delivery. It must be unworn, unwashed, uncut, uncoloured and in its original packaging with the bands and tags still attached. Email ${BUSINESS.email} to start a return.`,
  },
  {
    question: "How do pre-orders work?",
    answer: `Our current pre-order campaign closes on ${PREORDER.closes}. Full payment is taken at checkout to secure your pre-order. Production and delivery take an estimated ${PREORDER.workingDays} working days after the campaign closes, with estimated delivery on ${PREORDER.estimatedDelivery}. You'll get updates and tracking by email. Pre-ordering doesn't affect your statutory consumer rights. See our Pre-Order Policy for full details.`,
  },
  {
    question: "How many bundles do I need?",
    answer: "For a full sew-in, 2 bundles usually suit 14–16\", 2–3 bundles suit 18–22\" and 3–4 bundles suit 24\" and longer. Our Hair Match quiz or concierge can confirm the right count for your look.",
  },
  {
    question: "Can I dye or bleach the hair?",
    answer: "Yes, our human hair can be coloured, but we recommend a professional colourist. Coloured, bleached or chemically treated hair cannot be returned.",
  },
  {
    question: "How do I care for my hair?",
    answer: "Wash with a sulfate-free shampoo, deep condition regularly, use heat protectant, detangle gently from ends to roots and let it air-dry where possible. Store it brushed out in a dry place when you are not wearing it.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept major debit and credit cards, Apple Pay, Google Pay and PayPal through secure checkout, plus Paystack for customers paying in Naira.",
  },
  {
    question: "Can I place a custom order?",
    answer: "Yes. Use our Hair Concierge to request a custom texture, length or bundle count and we will come back to you with options and pricing.",
  },
];
