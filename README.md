# Party Menu — Food Ordering App

Project folder: rename **`task_management_solution`** → **`party-menu-app`** when the folder is not in use (stop `npm run dev`, close Cursor/VS Code from that folder, then rename in File Explorer or run `Rename-Item` in PowerShell).

Dish images use **Picsum** seeded URLs so thumbnails load reliably. To use your own photos, edit `src/data/initialMenuData.js` (`dishPhoto` or per-dish `image` fields).

A mobile-first party menu app built with React and Vite. Browse dishes by category, filter veg/non-veg, add items to your selection, view dish details in a bottom sheet, and open ingredient lists per dish.

## Setup

```bash
npm install
npm run dev
```

## Routes

| Route | Description |
|-------|-------------|
| `/login` | Sign in (same auth API as before) |
| `/` | Menu — categories, search, dish cards |
| `/cart` | Cart — review selected dishes |
| `/dish/:id/ingredients` | Ingredient list for a dish |
| `*` | 404 page |

## Login

Use the existing API credentials, for example:

- Email: `test@example.com`
- Password: `user123`

## Features

- Category tabs: Starter, Main Course, Desert, Sides
- Search and veg/non-veg filters
- Collapsible cuisine sections (e.g. North Indian)
- Add to cart / remove with selection persisted in `localStorage` (`food_party_cart_v1`) across reloads and routes
- Dish detail modal (Read more)
- Sticky footer with total count and Continue button
