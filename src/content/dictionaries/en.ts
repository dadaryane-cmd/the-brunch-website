/**
 * English UI + homepage copy. This object defines the shape every other
 * locale must match (see `Dictionary`). Copy is a draft for the restaurant to review.
 *
 * House style: plain, factual sentences. No em dashes, no slogans, no
 * "X, one Y" constructions, no section numbering or uppercase micro-labels.
 */
export const en = {
  meta: {
    title: "The Brunch Cafe & Kitchen, Yerevan",
    description:
      "Breakfast, brunch, pizza and pasta in Yerevan. The Brunch Cafe & Kitchen is at Cascade, Rio Mall and Dalma Garden Mall.",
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
    primary: "Main",
  },
  hero: {
    line1: "Beyond",
    line2: "the menu.",
    places: ["Three places in Yerevan:", "Cascade, Rio Mall and Dalma Garden Mall."],
    menuCta: "See the menu",
    findCta: "Addresses and phone numbers",
  },
  statement: {
    lines: ["The Brunch serves breakfast", "and brunch, pizza, pasta", "and drinks from the bar."],
  },
  gallery: {
    title: "On the table",
  },
  menu: {
    title: "Menu",
    cta: "See the menu",
  },
  atmosphere: {
    title: "Inside",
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
    hoursTbc: "Opening hours to be confirmed",
    all: "All locations",
  },
  instagram: {
    body: "See what's new on Instagram.",
    cta: "Open Instagram",
  },
  closing: {
    line1: "The Brunch",
    line2: "Cafe & Kitchen",
  },
  footer: {
    addresses: "Addresses",
    explore: "Pages",
    follow: "Social",
    rights: "All rights reserved.",
    proposal: "Website proposal prepared for The Brunch Cafe & Kitchen. Not the official website.",
  },
  menuPage: {
    sections: "Menu sections",
    prices: "Prices are in Armenian dram.",
    preview: "This is a sample menu made from the restaurant's photos. The current menu with prices will replace it.",
    delivery: "Order delivery on Glovo",
  },
  pages: {
    about: {
      lead: "A cafe and kitchen in Yerevan, at Cascade, in Rio Mall and in Dalma Garden Mall.",
      body: "This page is for the story of The Brunch: when it opened, who runs it and what each place is like. It will be written together with the restaurant.",
      roomsTitle: "The rooms",
      kitchenTitle: "From the kitchen",
      kitchenBody: "Breakfast plates, pasta, pizza and desserts, with coffee and cocktails from the bar.",
    },
    locations: {
      lead: "Three places in Yerevan. Call ahead or come by.",
      phone: "Phone and bookings",
      hours: "Opening hours",
      address: "Address",
      googleMaps: "Google Maps",
      yandexMaps: "Yandex Maps",
      delivery: "Delivery",
    },
    contact: {
      lead: "Call the place you are planning to visit to book a table, or write to us on Instagram or Facebook.",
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
