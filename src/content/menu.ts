import type { Localized } from "./types";
import type { PhotoKey } from "./site";

/**
 * THE MENU. Everything on the Menu page comes from this file.
 *
 * PREVIEW CONTENT: until the restaurant's real menu arrives, this lists only
 * dishes and drinks visible in the restaurant's own photos, named by what can
 * be seen. No prices or dietary tags are filled in, so none are shown.
 *
 * To add the real menu: one category per section of the printed menu, one item
 * per dish. `price` is in Armenian dram (a number, e.g. 3200); leave it out to
 * hide the price. `tags` only for facts the kitchen confirms. `photo` is
 * optional (a key from `photos` in site.ts).
 */
export type MenuTag = "vegetarian" | "vegan" | "spicy" | "glutenFree";

export type MenuItem = {
  id: string;
  name: Localized;
  description?: Localized;
  price?: number;
  tags?: MenuTag[];
  photo?: PhotoKey;
};

export type MenuCategory = {
  id: string;
  name: Localized;
  items: MenuItem[];
};

/** Shown at the bottom of the page while this is a preview. Set to false once the real menu is in. */
export const menuIsPreview = true;

export const menu: MenuCategory[] = [
  {
    id: "breakfast",
    name: { en: "Breakfast and brunch", hy: "Նախաճաշ և բրանչ", ru: "Завтраки и бранчи" },
    items: [
      {
        id: "french-toast",
        name: { en: "French toast", hy: "Ֆրանսիական տոստ", ru: "Французский тост" },
        description: { en: "berries and cream", hy: "հատապտուղներ և սերուցք", ru: "ягоды и сливки" },
        photo: "frenchToastApron",
      },
      {
        id: "brunch-plate",
        name: { en: "Brunch plate", hy: "Բրանչի ափսե", ru: "Бранч-тарелка" },
        description: { en: "eggs, toast and salad", hy: "ձու, տոստ և աղցան", ru: "яйца, тост и салат" },
        photo: "brunchPlateWine",
      },
    ],
  },
  {
    id: "to-share",
    name: { en: "To share", hy: "Կիսվելու համար", ru: "На компанию" },
    items: [
      {
        id: "prosciutto",
        name: { en: "Prosciutto", hy: "Պրոշուտո", ru: "Прошутто" },
        description: { en: "parmesan and rocket", hy: "պարմեզան և ռուկոլա", ru: "пармезан и руккола" },
        photo: "prosciutto",
      },
    ],
  },
  {
    id: "pasta-pizza",
    name: { en: "Pasta and pizza", hy: "Մակարոնեղեն և պիցցա", ru: "Паста и пицца" },
    items: [
      {
        id: "pasta-parmesan",
        name: { en: "Pasta with parmesan", hy: "Մակարոնեղեն պարմեզանով", ru: "Паста с пармезаном" },
        photo: "pastaRedWine",
      },
      {
        id: "margherita",
        name: { en: "Margherita", hy: "Մարգարիտա", ru: "Маргарита" },
        description: { en: "tomato, mozzarella, basil", hy: "լոլիկ, մոցարելլա, ռեհան", ru: "томат, моцарелла, базилик" },
        photo: "pizzaMargherita",
      },
      {
        id: "pepperoni",
        name: { en: "Pepperoni", hy: "Պեպերոնի", ru: "Пепперони" },
        description: { en: "jalapeño and basil", hy: "խալապենյո և ռեհան", ru: "халапеньо и базилик" },
        photo: "pizzaPepperoni",
      },
    ],
  },
  {
    id: "desserts",
    name: { en: "Desserts", hy: "Աղանդեր", ru: "Десерты" },
    items: [
      {
        id: "berry-dessert",
        name: { en: "Dessert with berries", hy: "Աղանդեր հատապտուղներով", ru: "Десерт с ягодами" },
        description: { en: "and cream", hy: "և սերուցքով", ru: "и сливками" },
        photo: "dessertSofa",
      },
    ],
  },
  {
    id: "coffee",
    name: { en: "Coffee", hy: "Սուրճ", ru: "Кофе" },
    items: [
      {
        id: "cappuccino",
        name: { en: "Cappuccino", hy: "Կապուչինո", ru: "Капучино" },
        description: { en: "espresso and steamed milk", hy: "էսպրեսո և տաքացրած կաթ", ru: "эспрессо и вспененное молоко" },
        photo: "coffeeTable",
      },
    ],
  },
  {
    id: "bar",
    name: { en: "Bar", hy: "Բար", ru: "Бар" },
    items: [
      {
        id: "coffee-cocktail",
        name: { en: "Coffee cocktail", hy: "Սուրճով կոկտեյլ", ru: "Кофейный коктейль" },
        description: { en: "with espresso foam", hy: "էսպրեսոյի փրփուրով", ru: "с пенкой эспрессо" },
        photo: "coffeeCocktail",
      },
    ],
  },
];

export const tagLabels: Record<MenuTag, Localized> = {
  vegetarian: { en: "vegetarian", hy: "բուսակերների համար", ru: "вегетарианское" },
  vegan: { en: "vegan", hy: "վեգան", ru: "веганское" },
  spicy: { en: "spicy", hy: "կծու", ru: "острое" },
  glutenFree: { en: "gluten free", hy: "առանց գլյուտենի", ru: "без глютена" },
};
