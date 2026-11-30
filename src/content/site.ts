import type { StaticImageData } from "next/image";
import type { Localized } from "./types";
import interiorArches from "@/assets/photos/interior-arches.webp";
import interiorWindow from "@/assets/photos/interior-window.webp";
import saladRose from "@/assets/photos/salad-rose.webp";
import strawberryTart from "@/assets/photos/strawberry-tart.webp";

/*
 * PLACEHOLDER PHOTOGRAPHY: the four photos below are the example images supplied
 * during Phase 1 (Instagram-story exports, ~1080px). Replace them with original
 * high-resolution files before launch; keep the keys so components don't change.
 */
export const photos = {
  interiorArches,
  interiorWindow,
  saladRose,
  strawberryTart,
} satisfies Record<string, StaticImageData>;

export type PhotoKey = keyof typeof photos;

export const social = {
  instagram: { handle: "@the_brunch_yvn", url: "https://www.instagram.com/the_brunch_yvn/" },
  facebook: { handle: "thebrunchyvn", url: "https://www.facebook.com/thebrunchyvn/" },
} as const;

export type Branch = {
  id: string;
  name: Localized;
  address: Localized;
  /** Daily hours as "HH:MM". `null` when not yet confirmed — the UI then links to Instagram. */
  hours: { opens: string; closes: string } | null;
  mapsQuery: string;
  photo: PhotoKey;
  /**
   * Sourced from the public Facebook page listing / photo captions found during Phase 1
   * (Instagram was not reachable from the build environment). Confirm before launch.
   */
  needsVerification: boolean;
};

export const branches: Branch[] = [
  {
    id: "cascade",
    name: { en: "Cascade", hy: "Կասկադ", ru: "Каскад" },
    address: {
      en: "1/1 A Tamanyan St, Yerevan",
      hy: "Թամանյան 1/1 Ա, Երևան",
      ru: "ул. Таманяна 1/1 А, Ереван",
    },
    hours: null,
    mapsQuery: "The Brunch, Tamanyan 1/1 A, Yerevan",
    photo: "interiorWindow",
    needsVerification: true,
  },
  {
    id: "rio-mall",
    name: { en: "Rio Mall", hy: "Ռիո Մոլ", ru: "Рио Молл" },
    address: {
      en: "Rio Mall, 8 Vahram Papazyan St, Yerevan",
      hy: "Ռիո Մոլ, Վահրամ Փափազյանի 8, Երևան",
      ru: "ТЦ Rio Mall, ул. Ваграма Папазяна 8, Ереван",
    },
    hours: { opens: "10:00", closes: "00:00" },
    mapsQuery: "The Brunch, Rio Mall, Yerevan",
    photo: "interiorArches",
    needsVerification: true,
  },
  {
    id: "dalma-garden-mall",
    name: { en: "Dalma Garden Mall", hy: "Դալմա Գարդեն Մոլ", ru: "Далма Гарден Молл" },
    address: {
      en: "Dalma Garden Mall, Yerevan",
      hy: "Դալմա Գարդեն Մոլ, Երևան",
      ru: "ТЦ Dalma Garden Mall, Ереван",
    },
    hours: { opens: "10:00", closes: "22:00" },
    mapsQuery: "The Brunch, Dalma Garden Mall, Yerevan",
    photo: "saladRose",
    needsVerification: true,
  },
];

export function directionsUrl(branch: Branch): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.mapsQuery)}`;
}

/** Homepage gallery — captions describe only what is visible in each photo. */
export const gallery: { photo: PhotoKey; title: Localized; note: Localized }[] = [
  {
    photo: "saladRose",
    title: {
      en: "Garden leaves, roasted tomato, grilled bread",
      hy: "Կանաչի, թխված լոլիկ, խորոված հաց",
      ru: "Зелень, запечённый томат, хлеб на гриле",
    },
    note: { en: "Kitchen", hy: "Խոհանոց", ru: "Кухня" },
  },
  {
    photo: "interiorWindow",
    title: { en: "The window table", hy: "Պատուհանի մոտ սեղանը", ru: "Стол у окна" },
    note: { en: "Cascade", hy: "Կասկադ", ru: "Каскад" },
  },
  {
    photo: "strawberryTart",
    title: { en: "Strawberry tart, pistachio", hy: "Ելակով տարտ, պիստակ", ru: "Тарт с клубникой и фисташкой" },
    note: { en: "Sweets", hy: "Քաղցրավենիք", ru: "Десерты" },
  },
  {
    photo: "interiorArches",
    title: { en: "Arches of light", hy: "Լույսի կամարներ", ru: "Арки света" },
    note: { en: "Interior", hy: "Ինտերիեր", ru: "Интерьер" },
  },
];

/**
 * PLACEHOLDER MENU PREVIEW: limited to dishes and drinks visible in the supplied photos.
 * The real menu (names, descriptions, prices in AMD) arrives in Phase 3.
 */
export const menuPreview: { category: Localized; name: Localized; description: Localized; photo: PhotoKey }[] = [
  {
    category: { en: "Kitchen", hy: "Խոհանոց", ru: "Кухня" },
    name: { en: "Garden salad", hy: "Այգու աղցան", ru: "Садовый салат" },
    description: {
      en: "roasted tomato, red onion, pine nuts, grilled bread",
      hy: "թխված լոլիկ, կարմիր սոխ, մայրու ընկույզ, խորոված հաց",
      ru: "запечённый томат, красный лук, кедровые орехи, хлеб на гриле",
    },
    photo: "saladRose",
  },
  {
    category: { en: "Sweets", hy: "Քաղցրավենիք", ru: "Десерты" },
    name: { en: "Strawberry tart", hy: "Ելակով տարտ", ru: "Тарт с клубникой" },
    description: { en: "fresh strawberries, pistachio", hy: "թարմ ելակ, պիստակ", ru: "свежая клубника, фисташка" },
    photo: "strawberryTart",
  },
  {
    category: { en: "Tea", hy: "Թեյ", ru: "Чай" },
    name: { en: "Black tea", hy: "Սև թեյ", ru: "Чёрный чай" },
    description: { en: "served in a glass pot", hy: "մատուցվում է ապակե թեյնիկով", ru: "в стеклянном чайнике" },
    photo: "strawberryTart",
  },
  {
    category: { en: "Wine", hy: "Գինի", ru: "Вино" },
    name: { en: "Rosé by the glass", hy: "Վարդագույն գինի՝ բաժակով", ru: "Розе по бокалам" },
    description: { en: "with lunch — or instead of it", hy: "ճաշի հետ կամ ճաշի փոխարեն", ru: "к обеду — или вместо него" },
    photo: "saladRose",
  },
];
