import type { StaticImageData } from "next/image";
import type { Localized } from "./types";
import barCounter from "@/assets/photos/bar-counter.jpg";
import brunchPlateWine from "@/assets/photos/brunch-plate-wine.jpg";
import coffeeCocktail from "@/assets/photos/coffee-cocktail.jpg";
import coffeeTable from "@/assets/photos/coffee-table.jpg";
import dessertSofa from "@/assets/photos/dessert-sofa.jpg";
import frenchToastApron from "@/assets/photos/french-toast-apron.jpg";
import neonSign from "@/assets/photos/neon-sign.jpg";
import pastaPass from "@/assets/photos/pasta-pass.jpg";
import pastaRedWine from "@/assets/photos/pasta-red-wine.jpg";
import pizzaMargherita from "@/assets/photos/pizza-margherita.jpg";
import pizzaPepperoni from "@/assets/photos/pizza-pepperoni.jpg";
import prosciutto from "@/assets/photos/prosciutto.jpg";
import terrace from "@/assets/photos/terrace.jpg";
import windowLamps from "@/assets/photos/window-lamps.jpg";
import windowPendant from "@/assets/photos/window-pendant.jpg";

/*
 * Photographs of The Brunch, used for this proposal until the restaurant
 * confirms which photos it wants on the site. Large files were
 * downscaled to 3200px and stripped of metadata. Smaller ones (1440px and
 * below, plus the heavily compressed coffee-cocktail) belong in small slots only.
 */
export const photos = {
  barCounter,
  brunchPlateWine,
  coffeeCocktail,
  coffeeTable,
  dessertSofa,
  frenchToastApron,
  neonSign,
  pastaPass,
  pastaRedWine,
  pizzaMargherita,
  pizzaPepperoni,
  prosciutto,
  terrace,
  windowLamps,
  windowPendant,
} satisfies Record<string, StaticImageData>;

export type PhotoKey = keyof typeof photos;

/** A photo placed in a fixed spot, with its alt text and crop focus (CSS object-position). */
export type Scene = { photo: PhotoKey; alt: Localized; position?: string };

export const scenes: Record<"hero" | "closing", Scene> = {
  hero: {
    photo: "windowLamps",
    alt: {
      en: "Window table with pendant lamps and plants",
      hy: "Սեղան պատուհանի մոտ՝ կախովի լամպերով և բույսերով",
      ru: "Стол у окна с подвесными лампами и растениями",
    },
    position: "50% 50%",
  },
  /** The day ends: the lit sign inside an arch next to "See you at brunch." */
  closing: {
    photo: "neonSign",
    alt: {
      en: "The Brunch sign lit in the evening",
      hy: "The Brunch-ի լուսավորված ցուցանակը երեկոյան",
      ru: "Вывеска The Brunch вечером",
    },
    position: "42% 50%",
  },
};

/** "Inside": a wall of three equal arches, like the arched panels in the rooms. */
export const insideArches: (Scene & { caption: Localized })[] = [
  {
    photo: "windowPendant",
    caption: { en: "By the window", hy: "Պատուհանի մոտ", ru: "У окна" },
    alt: {
      en: "Pendant lamp and plants by the window",
      hy: "Կախովի լամպ և բույսեր պատուհանի մոտ",
      ru: "Подвесная лампа и растения у окна",
    },
    position: "50% 40%",
  },
  {
    photo: "barCounter",
    caption: { en: "At the bar", hy: "Բարի մոտ", ru: "У бара" },
    alt: {
      en: "The bar counter under the green menu boards",
      hy: "Բարի վաճառասեղանը կանաչ ճաշացանկի ցուցատախտակների տակ",
      ru: "Барная стойка под зелёными досками с меню",
    },
    position: "38% 50%",
  },
  {
    photo: "terrace",
    caption: { en: "On the terrace", hy: "Բացօթյա հատվածում", ru: "На террасе" },
    alt: {
      en: "The terrace at the entrance, with lights and plants",
      hy: "Բացօթյա հատվածը մուտքի մոտ՝ լույսերով և բույսերով",
      ru: "Терраса у входа с огнями и растениями",
    },
    position: "50% 55%",
  },
];

export const social = {
  instagram: { handle: "@the_brunch_yvn", url: "https://www.instagram.com/the_brunch_yvn/" },
  facebook: { handle: "thebrunchyvn", url: "https://www.facebook.com/thebrunchyvn/" },
} as const;

/** Delivery apps the restaurant is listed on. Which branches deliver is not yet confirmed. */
export const delivery = {
  glovo: { name: "Glovo", url: "https://glovoapp.com/en/am/yerevan/stores/the-brunch" },
} as const;

export type Branch = {
  id: string;
  name: Localized;
  address: Localized;
  phone: { display: string; tel: string };
  /** Daily hours as "HH:MM", or `null` when unknown. Shown only when `hoursVerified`. */
  hours: { opens: string; closes: string } | null;
  /**
   * Addresses and phone numbers match the restaurant's own posts. Hours come
   * from public listings, which disagree, so the site shows them only once
   * this is true (until then: "Opening hours to be confirmed").
   */
  hoursVerified: boolean;
  mapsQuery: string;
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
    phone: { display: "044 012151", tel: "+37444012151" },
    hours: null,
    hoursVerified: false,
    mapsQuery: "The Brunch, Tamanyan 1/1 A, Yerevan",
  },
  {
    id: "rio-mall",
    name: { en: "Rio Mall", hy: "Ռիո Մոլ", ru: "Rio Mall" },
    address: {
      en: "Rio Mall, 8 Vahram Papazyan St, Yerevan",
      hy: "Ռիո Մոլ, Վահրամ Փափազյանի 8, Երևան",
      ru: "ТЦ Rio Mall, ул. Ваграма Папазяна 8, Ереван",
    },
    phone: { display: "044 012125", tel: "+37444012125" },
    hours: { opens: "10:00", closes: "00:00" },
    hoursVerified: false,
    mapsQuery: "The Brunch, Rio Mall, Yerevan",
  },
  {
    id: "dalma-garden-mall",
    name: { en: "Dalma Garden Mall", hy: "Դալմա Գարդեն Մոլ", ru: "Dalma Garden Mall" },
    address: {
      en: "Dalma Garden Mall, 3 Tsitsernakaberd Hwy, Yerevan",
      hy: "Դալմա Գարդեն Մոլ, Ծիծեռնակաբերդի խճուղի 3, Երևան",
      ru: "ТЦ Dalma Garden Mall, Цицернакабердское шоссе 3, Ереван",
    },
    phone: { display: "044 012131", tel: "+37444012131" },
    hours: { opens: "10:00", closes: "22:00" },
    hoursVerified: false,
    mapsQuery: "The Brunch, Dalma Garden Mall, Yerevan",
  },
];

export function directionsUrl(branch: Branch): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.mapsQuery)}`;
}

export function yandexMapsUrl(branch: Branch): string {
  return `https://yandex.com/maps/?text=${encodeURIComponent(branch.mapsQuery)}`;
}

/** Homepage gallery. Captions describe only what is visible in each photo. */
export const gallery: { photo: PhotoKey; title: Localized }[] = [
  {
    photo: "frenchToastApron",
    title: {
      en: "French toast with berries and cream",
      hy: "Ֆրանսիական տոստ հատապտուղներով և սերուցքով",
      ru: "Французский тост с ягодами и сливками",
    },
  },
  {
    photo: "pastaRedWine",
    title: {
      en: "Pasta with parmesan and a glass of red",
      hy: "Մակարոնեղեն պարմեզանով և մի բաժակ կարմիր գինի",
      ru: "Паста с пармезаном и бокал красного",
    },
  },
  {
    photo: "coffeeTable",
    title: { en: "Cappuccino and pastries", hy: "Կապուչինո և խմորեղեն", ru: "Капучино и выпечка" },
  },
  {
    photo: "brunchPlateWine",
    title: {
      en: "Brunch plate with eggs and salad",
      hy: "Բրանչի ափսե՝ ձվով և աղցանով",
      ru: "Бранч-тарелка с яйцами и салатом",
    },
  },
  {
    photo: "pastaPass",
    title: { en: "Pasta at the kitchen pass", hy: "Մակարոնեղենը՝ խոհանոցից", ru: "Паста на раздаче" },
  },
  {
    photo: "pizzaPepperoni",
    title: {
      en: "Pepperoni pizza with jalapeño and basil",
      hy: "Պեպերոնի պիցցա՝ խալապենյոյով և ռեհանով",
      ru: "Пицца пепперони с халапеньо и базиликом",
    },
  },
  {
    photo: "dessertSofa",
    title: { en: "Dessert with berries and cream", hy: "Աղանդեր հատապտուղներով և սերուցքով", ru: "Десерт с ягодами и сливками" },
  },
  {
    photo: "prosciutto",
    title: { en: "Prosciutto with parmesan and rocket", hy: "Պրոշուտո պարմեզանով և ռուկոլայով", ru: "Прошутто с пармезаном и рукколой" },
  },
  {
    photo: "pizzaMargherita",
    title: { en: "Margherita with fresh basil", hy: "Մարգարիտա՝ թարմ ռեհանով", ru: "Маргарита со свежим базиликом" },
  },
  {
    photo: "coffeeCocktail",
    title: { en: "Coffee cocktail", hy: "Սուրճով կոկտեյլ", ru: "Кофейный коктейль" },
  },
];

/**
 * The homepage's short menu list, taken from the sample menu (see menu.ts).
 * Replace with signature dishes once the real menu arrives.
 */
export const menuPreview: { category: Localized; name: Localized; description: Localized; photo: PhotoKey }[] = [
  {
    category: { en: "Breakfast and brunch", hy: "Նախաճաշ և բրանչ", ru: "Завтраки и бранчи" },
    name: { en: "French toast", hy: "Ֆրանսիական տոստ", ru: "Французский тост" },
    description: { en: "With berries and cream", hy: "Հատապտուղներով և սերուցքով", ru: "С ягодами и сливками" },
    photo: "frenchToastApron",
  },
  {
    category: { en: "Kitchen", hy: "Խոհանոց", ru: "Кухня" },
    name: { en: "Pasta", hy: "Մակարոնեղեն", ru: "Паста" },
    description: { en: "With parmesan", hy: "Պարմեզանով", ru: "С пармезаном" },
    photo: "pastaRedWine",
  },
  {
    category: { en: "Pizza", hy: "Պիցցա", ru: "Пицца" },
    name: { en: "Margherita", hy: "Մարգարիտա", ru: "Маргарита" },
    description: { en: "Tomato, mozzarella and basil", hy: "Լոլիկ, մոցարելլա և ռեհան", ru: "Томат, моцарелла и базилик" },
    photo: "pizzaMargherita",
  },
  {
    category: { en: "Coffee", hy: "Սուրճ", ru: "Кофе" },
    name: { en: "Cappuccino", hy: "Կապուչինո", ru: "Капучино" },
    description: { en: "Espresso and steamed milk", hy: "Էսպրեսո և տաքացրած կաթ", ru: "Эспрессо и вспененное молоко" },
    photo: "coffeeTable",
  },
  {
    category: { en: "Bar", hy: "Բար", ru: "Бар" },
    name: { en: "Coffee cocktail", hy: "Սուրճով կոկտեյլ", ru: "Кофейный коктейль" },
    description: { en: "With espresso foam", hy: "Էսպրեսոյի փրփուրով", ru: "С пенкой эспрессо" },
    photo: "coffeeCocktail",
  },
];

/** Curated Instagram row (small tiles, so lower-resolution photos are fine here). */
export const instagramTiles: PhotoKey[] = ["dessertSofa", "pizzaPepperoni", "prosciutto", "coffeeCocktail", "brunchPlateWine", "pizzaMargherita"];
