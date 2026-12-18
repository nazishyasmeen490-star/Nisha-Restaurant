# Nisha Restaurant

### ▶ Live website: **https://nisha-table.vibepreview.app**

A family kitchen on Peshawar Road, Rawalpindi serving Punjabi tarka, coal-grilled kababs, karahi cooked to order, nihari and fresh tandoor breads.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home — hero, categories, signature dishes, story, services, hours and map, with a sunset scroll sky |
| `/menu` | Full menu laid out as an open book with 3D page flips, one spread per category |
| `/reservations` | Table reservation form (name, phone, date, time, guests, notes) |
| `/order` | Online ordering with cart and delivery / pickup choice |
| `/about` | The story behind the kitchen |
| `/contact` | Address, phone, WhatsApp, opening hours and map |

## Stack

- TanStack Start v1 (React 19) with file-based routes in `src/routes`
- Vite 7/8 build, TypeScript
- Tailwind CSS v4 with semantic design tokens in `src/styles.css`
- shadcn/ui components in `src/components/ui`

## Development

```sh
bun install
bun run dev
```

Production build:

```sh
bun run build
```

## Notes

- All prices are in PKR and live in `src/lib/menu.ts`; contact details, hours and delivery areas live in `src/lib/site.ts`.
- The reservation, order and contact forms are demo-only: nothing is stored or sent.
- The map is a Google Maps embed.
