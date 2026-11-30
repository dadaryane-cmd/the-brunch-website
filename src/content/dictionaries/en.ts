/**
 * English UI + homepage copy. This object defines the shape every other
 * locale must match (see `Dictionary`). Copy is draft — the client reviews text.
 */
export const en = {
  meta: {
    title: "The Brunch — Cafe & Kitchen in Yerevan",
    description:
      "Breakfast that lasts, lunch that lingers and an evening glass. The Brunch Cafe & Kitchen in Yerevan — at Cascade, Rio Mall and Dalma Garden Mall.",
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
    home: "The Brunch, home",
  },
  hero: {
    line1: "Beyond",
    line2: "the",
    line2Em: "menu.",
    kicker: "Cafe & Kitchen — Yerevan",
    caption: "Morning light, a late breakfast, a table that stays yours.",
    scroll: "Scroll",
  },
  statement: {
    label: "Morning",
    lines: ["Coffee at ten.", "Lunch that runs late.", "A glass before anyone", "checks the time."],
    body:
      "The Brunch is a cafe and kitchen for the hours in between — breakfast that turns into lunch, lunch that turns into evening. Plates made to share, rooms made to stay in.",
  },
  gallery: {
    label: "Midday",
    title: "On the table",
    hint: "Scroll sideways",
  },
  menu: {
    label: "From the kitchen",
    title: "A menu worth reading slowly.",
    cta: "Open the full menu",
  },
  atmosphere: {
    label: "Afternoon",
    title: "The room is part of the recipe.",
    body:
      "Warm wood, soft light, green leaves by the window. Every place has its own character — and the same unhurried rhythm.",
  },
  locations: {
    label: "Evening",
    title: "Three addresses, one table.",
    hours: "Hours",
    daily: "Daily",
    directions: "Directions",
    hoursOnInstagram: "Hours on Instagram",
    all: "All locations",
  },
  instagram: {
    label: "Every day",
    title: "Follow the table",
    body: "New plates, new mornings, the occasional sunflower.",
    cta: "Open Instagram",
  },
  closing: {
    line1: "See you",
    line2: "at brunch.",
  },
  footer: {
    addresses: "Addresses",
    explore: "Explore",
    follow: "Follow",
    rights: "All rights reserved.",
  },
  stub: {
    title: "This page is being set.",
    body: "We are preparing this page. In the meantime, the homepage and our Instagram have everything you need.",
    back: "Back to home",
  },
};

export type Dictionary = typeof en;
