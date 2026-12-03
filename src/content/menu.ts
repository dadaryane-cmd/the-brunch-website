import type { Localized } from "./types";
import type { PhotoKey } from "./site";

/**
 * THE MENU. Everything on the Menu page comes from this file.
 *
 * SAMPLE CONTENT: until the restaurant's real menu arrives, this lists only
 * dishes and drinks visible in the photos, named by what can be seen. No
 * prices or dietary tags are filled in, so none are shown, and the page says
 * it is a sample. Search engines get no Menu data while `menuIsPreview` is true.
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
        description: { en: "With berries and cream", hy: "Հատապտուղներով և սերուցքով", ru: "С ягодами и сливками" },
        photo: "frenchToastApron",
      },
      {
        id: "brunch-plate",
        name: { en: "Brunch plate", hy: "Բրանչի ափսե", ru: "Бранч-тарелка" },
        description: { en: "Eggs, toast and salad", hy: "Ձու, տոստ և աղցան", ru: "Яйца, тост и салат" },
        photo: "brunchPlateWine",
      },
    ],
  },
  {
    id: "kitchen",
    name: { en: "Pasta, pizza and plates to share", hy: "Մակարոնեղեն, պիցցա և ուտեստներ կիսվելու համար", ru: "Паста, пицца и закуски на компанию" },
    items: [
      {
        id: "prosciutto",
        name: { en: "Prosciutto", hy: "Պրոշուտո", ru: "Прошутто" },
        description: { en: "With parmesan and rocket", hy: "Պարմեզանով և ռուկոլայով", ru: "С пармезаном и рукколой" },
        photo: "prosciutto",
      },
      {
        id: "pasta-parmesan",
        name: { en: "Pasta", hy: "Մակարոնեղեն", ru: "Паста" },
        description: { en: "With parmesan", hy: "Պարմեզանով", ru: "С пармезаном" },
        photo: "pastaRedWine",
      },
      {
        id: "margherita",
        name: { en: "Margherita", hy: "Մարգարիտա", ru: "Маргарита" },
        description: { en: "Tomato, mozzarella and basil", hy: "Լոլիկ, մոցարելլա և ռեհան", ru: "Томат, моцарелла и базилик" },
        photo: "pizzaMargherita",
      },
      {
        id: "pepperoni",
        name: { en: "Pepperoni", hy: "Պեպերոնի", ru: "Пепперони" },
        description: { en: "With jalapeño and basil", hy: "Խալապենյոյով և ռեհանով", ru: "С халапеньо и базиликом" },
        photo: "pizzaPepperoni",
      },
    ],
  },
  {
    id: "dessert-drinks",
    name: { en: "Desserts and drinks", hy: "Աղանդեր և խմիչքներ", ru: "Десерты и напитки" },
    items: [
      {
        id: "berry-dessert",
        name: { en: "Berry dessert", hy: "Աղանդեր հատապտուղներով", ru: "Ягодный десерт" },
        description: { en: "With cream", hy: "Սերուցքով", ru: "Со сливками" },
        photo: "dessertSofa",
      },
      {
        id: "cappuccino",
        name: { en: "Cappuccino", hy: "Կապուչինո", ru: "Капучино" },
        description: { en: "Espresso and steamed milk", hy: "Էսպրեսո և տաքացրած կաթ", ru: "Эспрессо и вспененное молоко" },
        photo: "coffeeTable",
      },
      {
        id: "coffee-cocktail",
        name: { en: "Coffee cocktail", hy: "Սուրճով կոկտեյլ", ru: "Кофейный коктейль" },
        description: { en: "With espresso foam", hy: "Էսպրեսոյի փրփուրով", ru: "С пенкой эспрессо" },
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
