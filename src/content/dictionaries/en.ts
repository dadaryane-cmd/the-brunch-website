/**
 * English UI + homepage copy. This object defines the shape every other
 * locale must match (see `Dictionary`). Copy is draft; the client reviews text.
 *
 * House style: plain, factual sentences. No em dashes, no slogans, no
 * "X, one Y" constructions, no section numbering or uppercase micro-labels.
 */
export const en = {
  meta: {
    title: "The Brunch Cafe & Kitchen, Yerevan",
    description:
      "Breakfast, brunch and lunch in Yerevan. The Brunch Cafe & Kitchen is at Cascade, Rio Mall and Dalma Garden Mall.",
  },
  nav: {
    menu: "Menu",
    about: "About",
    locations: "Locations",
    contact: "Contact",
    open: "Open navigation",
    close: "Close navigation",
    skip: "Skip to content",
    language: "Language",
    home: "Home",
    homeLabel: "The Brunch, home",
  },
  hero: {
    line1: "Beyond",
    line2: "the menu.",
    places: ["Three places in Yerevan:", "Cascade, Rio Mall and Dalma Garden Mall."],
    menuCta: "See the menu",
    findCta: "Find the nearest one",
  },
  statement: {
    lines: ["Breakfast, brunch and lunch,", "with coffee, tea and wine,", "in three places in Yerevan."],
  },
  gallery: {
    title: "On the table",
  },
  menu: {
    title: "Menu",
    cta: "See the full menu",
  },
  atmosphere: {
    title: "Inside",
    body:
      "Big windows, warm light, wood and plants. Each of the three places is furnished differently.",
  },
  reviews: {
    title: "Guests on Google",
    lead: "Reviews left on Google Maps.",
    more: "See all reviews on Google Maps",
    source: "Google review",
    stars: "{n} out of 5 stars",
    translatedFrom: { en: "Translated from English", hy: "Translated from Armenian", ru: "Translated from Russian" },
  },
  locations: {
    title: "Three places in Yerevan",
    openDaily: "Open daily",
    directions: "Open in Maps",
    hoursOnInstagram: "Opening hours on Instagram",
    all: "All locations",
  },
  instagram: {
    body: "See what's new on Instagram.",
    cta: "Open Instagram",
  },
  closing: {
    line1: "See you",
    line2: "at brunch.",
  },
  footer: {
    addresses: "Addresses",
    explore: "Pages",
    follow: "Social",
    rights: "All rights reserved.",
  },
  menuPage: {
    sections: "Menu sections",
    prices: "Prices are in Armenian dram.",
    preview: "This is a preview of the menu. The full menu with prices is coming soon.",
  },
  pages: {
    about: {
      lead: "A cafe and kitchen in Yerevan, at Cascade, in Rio Mall and in Dalma Garden Mall.",
      body: "The Brunch serves breakfast, brunch and lunch, with coffee, tea and wine. Each of the three places is furnished differently, with big windows, warm light, wood and plants.",
      roomsTitle: "The rooms",
      kitchenTitle: "From the kitchen",
      kitchenBody: "Breakfast plates, pasta, pizza and desserts, with coffee and cocktails from the bar.",
    },
    locations: {
      lead: "Three places in Yerevan. Call ahead or come by.",
      phone: "Phone",
      hours: "Opening hours",
      address: "Address",
      googleMaps: "Google Maps",
      yandexMaps: "Yandex Maps",
    },
    contact: {
      lead: "Call the place you are planning to visit, or write to us on Instagram or Facebook.",
      byPhone: "By phone",
      online: "Online",
    },
  },
  stub: {
    title: "Coming soon",
    body: "This page isn't ready yet. Until it is, you can find us on Instagram.",
    back: "Back to the homepage",
  },
};

export type Dictionary = typeof en;
