# UniDash

UniDash is a campus food-ordering website built with **HTML, CSS and plain JavaScript**.

The project is intentionally kept simple so a beginner can study how a website is structured and how its features work.

## 1. Project files

| File | What it is responsible for |
| --- | --- |
| `index.html` | Structure of the customer-facing website. |
| `styles.css` | Colours, layout, spacing, cards, drawer, modals and mobile design. |
| `app.js` | Food menu, search, basket, totals, campus label and demo checkout. |
| `admin.html` | Structure of the management portal. |
| `admin.css` | Styling for the management portal. |
| `admin.js` | Adding/editing food, availability, deleting food and updating order statuses. |

## 2. How to run the project

1. Download or clone this repository.
2. Open the folder in Visual Studio Code.
3. Open `index.html` in your browser. You can also use the VS Code Live Server extension.
4. To view the management page, open `admin.html`.

There is no build command and no package installation required.

## 3. Recommended learning order

Study one part at a time. Do not try to understand the whole project in one sitting.

### Step 1 — HTML structure

Start with `index.html`.

Learn:
- What `<head>` and `<body>` do.
- How headings, paragraphs, links, buttons and forms work.
- How an `id` lets JavaScript find an HTML element.
- How the stylesheet and JavaScript files are connected to the page.

Try changing the hero heading and one paragraph. Refresh the browser to see the result.

### Step 2 — CSS styling

Open `styles.css`.

The CSS is grouped into sections:
1. Global styles and colour variables.
2. Header and hero section.
3. Menu cards and filters.
4. Basket drawer and modal windows.
5. Footer and responsive mobile rules.

Try changing `--lime` near the top of the file. This is a CSS variable used for the main accent colour.

### Step 3 — JavaScript basics

Open `app.js` and follow this order:

1. **Starter data and shared variables** — the sample food objects and the basket.
2. **Helper functions** — finding elements, formatting money and saving data.
3. **Food menu functions** — filtering and displaying food.
4. **Shopping basket functions** — adding food, changing quantities and calculating totals.
5. **Modal functions** — opening and closing panels.
6. **Campus location function** — saving the delivery-point label.
7. **Checkout functions** — creating and saving a demo order.
8. **Event listeners** — connecting button clicks and form submissions to functions.
9. **initializeWebsite()** — starts the page.

Every function has a comment explaining its purpose. Read the comment, then read the function body line by line.

### Step 4 — Management portal

Open `admin.html`, then `admin.js`.

Study how the page:
- Displays the menu items.
- Opens the add/edit form.
- Saves a new food item.
- Changes whether a food item is available.
- Deletes a food item after confirmation.
- Displays orders and changes their statuses.

### Step 5 — Practise by changing the project

Try these exercises in order:

1. Change the price of the Classic Smash.
2. Add a new food object to the starter menu.
3. Change the delivery fee from KES 80 to KES 100.
4. Add a new food category and a matching filter button.
5. Change the hero heading using HTML.
6. Change the mobile menu card layout using CSS.
7. Add a new order status and explain what the status button does.

Make one change at a time, save the file and refresh the browser. If something stops working, undo only the last change and try again.

## 4. Important JavaScript concepts used here

- **Variable:** stores information, for example `let cart = {}`.
- **Array:** stores a list of items, for example the food menu.
- **Object:** stores related details about one item, such as its name and price.
- **Function:** a reusable block of code that performs a task.
- **Condition:** `if` checks whether something is true before running code.
- **Loop:** `forEach` repeats an action for each item in a list.
- **Event listener:** waits for an action such as a button click.
- **localStorage:** saves small pieces of information in the current browser.
- **DOM:** the browser's representation of the HTML page, which JavaScript can read and update.

## 5. Demo limitations

This is a learning prototype, not yet a production delivery platform.

- Menu, basket and orders are stored in the current browser only.
- The management portal does not have secure staff login.
- Checkout does not collect real payments.
- Order status changes are demonstrations, not live courier tracking.
- There is no shared database, live map, GPS tracking or courier dispatch.

For a real service, the project will need a secure backend, a shared database, authentication and a payment provider. Do not store secret API keys in front-end JavaScript.

## 6. Deployment

Import this repository into Vercel as a static site. Use the repository root, with no build command or output directory. The customer page is `index.html`; the management page is `/admin.html`.
