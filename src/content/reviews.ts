import type { Locale } from "@/i18n/config";
import type { Localized } from "./types";

/**
 * Guest reviews from Google Maps (public reviews, copied from screenshots, Dec 2026).
 * Quoting them on the launched site needs the restaurant's OK.
 * `text[original]` is the guest's own words (only spacing typos fixed); the other
 * languages are our translations and are marked as such on the page.
 * Names are shortened to first name + initial; no profile photos, no dates.
 */
export type Review = {
  id: string;
  name: string;
  original: Locale;
  rating: 1 | 2 | 3 | 4 | 5;
  text: Localized;
};

export const reviews: Review[] = [
  {
    id: "ninawill",
    name: "NinaWill F.",
    original: "en",
    rating: 5,
    text: {
      en: "I like this little cozy spot. They have fresh and healthy food. I liked their salad and grilled salmon. I am quite picky on my food, and I was happy with the food. They are very friendly and Arsen is so nice and speak English as well. Which is a big bonus. In my two weeks vacations, I visited them twice. Highly recommended.",
      hy: "Ինձ դուր է գալիս այս փոքրիկ հարմարավետ վայրը։ Այստեղ թարմ և առողջարար սնունդ է։ Հավանեցի աղցանը և խորոված սաղմոնը։ Ես բավականին պահանջկոտ եմ սննդի հարցում, և գոհ մնացի։ Աշխատակիցները շատ ընկերասեր են, իսկ Արսենը շատ հաճելի է և անգլերեն էլ է խոսում, ինչը մեծ առավելություն է։ Երկշաբաթյա արձակուրդիս ընթացքում երկու անգամ այցելեցի։ Խորհուրդ եմ տալիս։",
      ru: "Мне нравится это маленькое уютное место. Здесь свежая и полезная еда. Понравились салат и лосось на гриле. Я довольно придирчиво отношусь к еде, и еда мне понравилась. Здесь очень дружелюбно, а Арсен очень приятный и к тому же говорит по-английски, что большой плюс. За две недели отпуска удалось прийти дважды. Очень рекомендую.",
    },
  },
  {
    id: "milena",
    name: "Milena M.",
    original: "hy",
    rating: 5,
    text: {
      hy: "Իմ ամենասիրելի սրճարանն է։ Ամեն անգամ գալով՝ ուղղակի հաճույք եմ ստանում։ Անձնակազմը անչափ ընկերասեր է, ջերմ ու հոգատար՝ յուրաքանչյուր հաճախորդի նկատմամբ։ Իսկ ուտեստներն ու խմիչքները պարզապես աննկարագրելի համեղ են։ Միանշանակ խորհուրդ եմ տալիս բոլորին։",
      en: "My favourite cafe. Every time I come, it is simply a pleasure. The staff are incredibly friendly, warm and caring towards every guest. And the food and drinks are indescribably delicious. I definitely recommend it to everyone.",
      ru: "Моё самое любимое кафе. Каждый раз прихожу с удовольствием. Персонал невероятно дружелюбный, тёплый и внимательный к каждому гостю. А блюда и напитки просто неописуемо вкусные. Однозначно рекомендую всем.",
    },
  },
  {
    id: "rem",
    name: "Rem",
    original: "en",
    rating: 5,
    text: {
      en: "Exceptional service of Mr. Sako and the rest of the team. Food is great, ambiance is great. We highly recommend The Brunch, Dalma Mall.",
      hy: "Բացառիկ սպասարկում պարոն Սաքոյի և ամբողջ թիմի կողմից։ Սնունդը հիանալի է, մթնոլորտը՝ հիանալի։ Խորհուրդ ենք տալիս The Brunch-ը Դալմա Մոլում։",
      ru: "Исключительное обслуживание от господина Сако и всей команды. Отличная еда, отличная атмосфера. Очень рекомендуем The Brunch в Dalma Mall.",
    },
  },
  {
    id: "ani",
    name: "Ani M.",
    original: "hy",
    rating: 5,
    text: {
      hy: "Լինելով Դալմա մասնաճյուղի մշտական հաճախորդ՝ սիրով ցանկանում ենք թողնել մեր կարծիքը։ Խոհանոցը պարզապես հիանալի է, իսկ սպասարկող անձնակազմը չափազանց բարեհամբույր՝ մասնավորապես Արսեն անունով բանիմաց երիտասարդը, ով միշտ անասելի պրոֆեսիոնալիզմ է ցուցաբերում իր աշխատանքում։",
      en: "As regular guests of the Dalma branch, we would love to leave our review. The kitchen is simply excellent, and the staff are exceptionally kind, especially a knowledgeable young man named Arsen, who always works with remarkable professionalism.",
      ru: "Как постоянные гости филиала в Dalma, с удовольствием оставляем отзыв. Кухня просто прекрасная, а персонал очень доброжелательный, особенно знающий молодой человек по имени Арсен, который всегда работает с невероятным профессионализмом.",
    },
  },
  {
    id: "natalie",
    name: "Natalie H.",
    original: "en",
    rating: 5,
    text: {
      en: "We had a delicious dinner here. There is so much to choose from. The food and the drinks were great. The staff were also very friendly. We wish we could have gone back there to eat again, however we were leaving Yerevan the next day.",
      hy: "Այստեղ համեղ ընթրիք ունեցանք։ Ընտրությունը շատ մեծ է։ Ուտեստներն ու ըմպելիքները հիանալի էին, աշխատակիցներն էլ՝ շատ ընկերասեր։ Կցանկանայինք նորից գալ, բայց հաջորդ օրը մեկնում էինք Երևանից։",
      ru: "У нас был вкусный ужин. Очень большой выбор. Еда и напитки были отличными, а персонал очень дружелюбным. Хотели бы вернуться ещё раз, но на следующий день уезжали из Еревана.",
    },
  },
];

/** The large quote: a review originally written in the page's language. */
export const featuredReview: Record<Locale, string> = { en: "ninawill", hy: "milena", ru: "ninawill" };

export const googleReviewsUrl = "https://www.google.com/maps/search/?api=1&query=The+Brunch+Cafe+%26+Kitchen+Yerevan";
