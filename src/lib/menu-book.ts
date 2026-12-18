import { categories, itemsByCategory, type CategoryId, type MenuItem } from "./menu";

export type BookPage = {
  key: string;
  categoryId: CategoryId;
  label: string;
  urdu: string;
  blurb: string;
  image: string;
  part: "opening" | "closing";
  items: MenuItem[];
  total: number;
};

/** Items printed on the opening page of a category (the rest continue overleaf). */
const OPENING_ITEMS = 3;

/**
 * The menu is laid out as a book: every category gets one spread, which is
 * two pages — an opening page with the category header and the first dishes,
 * and a closing page with the rest.
 */
export const bookPages: BookPage[] = categories.flatMap((category) => {
  const items = itemsByCategory(category.id);
  const split = Math.min(OPENING_ITEMS, Math.max(1, Math.ceil(items.length / 2)));
  const base = {
    categoryId: category.id,
    label: category.label,
    urdu: category.urdu,
    blurb: category.blurb,
    image: category.image,
    total: items.length,
  };

  return [
    {
      ...base,
      key: `${category.id}-opening`,
      part: "opening" as const,
      items: items.slice(0, split),
    },
    {
      ...base,
      key: `${category.id}-closing`,
      part: "closing" as const,
      items: items.slice(split),
    },
  ];
});

export const bookSpreadCount = categories.length;
