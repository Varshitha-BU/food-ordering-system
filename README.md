# Royal Feast — Contemporary Indian Fine Dining

A responsive, multi-page restaurant website crafted with **pure HTML, CSS, and vanilla JavaScript** in an obsidian black, brushed gold, and warm cream palette. No React, Node.js runtime, Firebase, backend server, or external API keys are required.

> **Important Notice:** Food ordering, GST calculations, checkout confirmations, table reservations, and contact inquiries are **client-side demonstrations** only. No real payments are processed and no data leaves your browser.

## Included Features

- **Editorial Homepage (`index.html`)** — Candlelit hero photography, dining overview, filterable signature dishes, heritage story, guest reviews, and a validated demo reservation form.
- **Interactive Food Menu (`menu.html`)** — 18 curated dishes priced in Indian Rupees (`₹`), category tabs (`Starters`, `Mains`, `Breads & Rice`, `Desserts & Drinks`), Vegetarian / Non-Vegetarian dietary filters with standard square-dot markers, live search, and instant Add to Cart controls.
- **About Us (`about.html`)** — Kitchen philosophy, three core principles, 1998–2026 milestone timeline, and private dining room showcase.
- **Contact & Reservations (`contact.html`)** — Indiranagar flagship details, hours, directions note, validated demo table reservation form, and validated demo inquiry form.
- **Demo Login (`login.html`)** — Password-free simulated sign-in accepting any valid email and non-empty password, show/hide password toggle, username derived from email, `localStorage` session persistence (passwords are never stored), Logout button, and login requirement before placing a food order.
- **Persistent Shopping Cart (`script.js`)** — Slide-over Order Bag persisted in `localStorage` across all pages with quantity steppers, item removal, subtotal, 5% GST estimate, grand total in `₹`, and a simulated checkout flow generating demo receipt IDs (`RF-DEMO-XXXX`).
- **Accessible & Responsive Design (`style.css`)** — Mobile slide-out navigation drawer, keyboard Escape handling, visible focus rings, WCAG-conscious contrast, and `prefers-reduced-motion` support.

## File Structure

```text
.
├── index.html                  # Homepage
├── menu.html                   # Interactive menu & dietary filters
├── about.html                  # Story, philosophy & milestones
├── contact.html                # Contact details, inquiry & reservation forms
├── login.html                  # Demo Login page (client-side only)
├── style.css                   # Black, gold & cream design system
├── script.js                   # Vanilla JS state, cart, filters & validation
├── Dockerfile                  # Production Nginx static container
├── README.md                   # Documentation
├── src/
│   └── assets/
│       └── images/             # Local restaurant & food photography
└── .github/
    └── workflows/
        └── pages.yml           # Automated validation & GitHub Pages deployment
```

## Run Locally in VS Code

1. Download or clone the repository and open the folder in VS Code.
2. Install the **Live Server** extension (by Ritwick Dey) or open `index.html` directly in any browser.
3. Click **Go Live** on the VS Code status bar to preview all pages with relative paths intact.

## Run with Docker

```bash
docker build -t royal-feast .
docker run --rm -p 8080:80 royal-feast
```

Then visit `http://localhost:8080` in your browser.

## Deploy to GitHub Pages

1. Push the repository to GitHub with `main` as your default branch.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` runs `.github/workflows/pages.yml`, validates required files, relative links, and JavaScript syntax, and deploys the static site directly to GitHub Pages.
