# UniDash

A responsive campus food-delivery storefront and management dashboard built with plain HTML, CSS and JavaScript.

## Run locally
Open `index.html` in a modern browser. No build step or package installation is required.

## Included
- Responsive food storefront with seeded sample menu and food photography.
- Category filters and live search.
- Basket with quantity controls, subtotal, delivery estimate and total.
- Guest checkout form and demo order confirmation/tracking UI.
- Campus/delivery-point label.
- Management portal (`admin.html`) to add, edit, pause/enable and delete menu items, view orders and update order statuses.
- Local browser persistence via `localStorage`.

## Demo limitations — read before production
This is a front-end prototype. Orders, menu edits and basket data are stored in the current browser only. They are not shared between devices or staff members. Checkout does not collect payment, and order tracking is a demonstration status display. The map/geolocation, real courier dispatch, customer accounts, secure staff authentication, payments, notifications and shared database are not connected.

## Deploy with Vercel
Import this repository into Vercel as a static site. Use the repository root, with no build command or output directory. The storefront is `index.html`; the management portal is `/admin.html`.

## Suggested production architecture
Keep this static front end as the UI, then add a secure backend (e.g. Supabase/Firebase or a custom API) for authenticated staff access, shared menu and order data, payments, dispatch, location sharing and audit logs. Never put secret API keys in browser JavaScript.
