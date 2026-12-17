# Inara Restro Cafe website

Plain HTML, CSS and JavaScript. No build step: open `index.html`, or upload the whole folder to any web host.

- `index.html` page structure
- `css/styles.css` all styling
- `js/menu-data.js` the 10 menu categories, their dishes and their photos
- `js/ripple.js` hero water-ripple effect
- `js/main.js` navigation, animations, menu cards and dish dialog
- `assets/images/` put your own photos here

## Changing a category photo
Open `js/menu-data.js` and edit the `img` value of the category.
It accepts a web URL or a local path, for example `"assets/images/pizza.jpg"`.
If a photo fails to load, the card shows a plain green tile instead of a broken image.
