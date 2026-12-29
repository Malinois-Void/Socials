# Socials

A small data-driven social profile site.

## Structure

- `index.html` is the permanent shell: topbar, responsive section navigation, profile banner, app mount point and footer.
- `assets/css/main.css` is the shared responsive D&D layout system, with a Void-specific harbour-blue, chestnut, cream and paw-orange theme.
- `assets/css/socials.css` contains only the Socials specific layouts and components.
- `assets/js/app.js` loads the data, handles hash routing and renders the three sections.
- `data/site.json` is the source of truth for profile details, social links, about text and costumes.
- `photos/pfp.jpg` is the profile image.
- `photos/void-character-reference.jpg` is the character reference sheet shown on the About page.
- `assets/img/void-paw.svg` and `assets/img/void-scales.svg` provide the paw and subtle scale details used by the Void theme.

## Editing content

Edit `data/site.json` to change the profile, add or remove social links, update the about text, or add costumes. The page renderers automatically display the data. Add a costume with `type`, `title`, optional `src`, `details` and `description`.

## Running locally

Because the app loads JSON with `fetch`, serve the folder through a local web server rather than opening `index.html` directly. For example: `python -m http.server 8000`.

---

© 2026 Malinois-Void
