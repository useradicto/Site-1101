<<<<<<< HEAD
# Site-1101
=======
# Vaqif Seyidzade — SITE 1101

Personal site for **SITE 1101: Principles of Information Systems** at ADA University. Static HTML, CSS, and JavaScript. No build step and no framework.

GitHub: [useradicto](https://github.com/useradicto)

## View it

From this folder:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`. Opening `index.html` directly also works. Google Fonts need a network connection either way.

## Files

```
index.html              Home
about.html              Biography and the proofing game
projects.html           The four course projects
css/styles.css          Layout, type, light and dark themes
js/main.js              Theme, menu, year, image fallbacks
js/gamified-about.js    About-page game (loaded only there)
assets/images/          SVG plates and the favicon
```

## Theme

The first visit is light: off-white `#FAF9F6`, charcoal `#18181B`, slate blue `#1E3A8A`, amber `#D97706`. The header button writes `theme` as `light` or `dark` in `localStorage`. A short script in each page `<head>` reads that value before paint, so a saved dark theme does not flash white.

## About page

Five words in the biography are swapped for a wrong reading. Choose the reading that matches the site. Progress is stored under `draft-proofed`. **Reset the draft** puts the mistakes back.

With JavaScript off, the essay stays in its corrected wording.

## Images

Illustrations are SVG. `js/main.js` listens to every `img`. If a file is missing or fails, the broken icon is replaced by a hatched stand-in that keeps the alt text.

## Video embeds

Wrap a YouTube iframe in `.video-embed` to keep it at 16:9 without overflowing its column on smaller screens:

```html
<div class="video-embed">
  <iframe
    src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
    title="Video title"
    loading="lazy"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerpolicy="strict-origin-when-cross-origin"
    allowfullscreen></iframe>
</div>
```

## Type

[Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) for text, [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) for labels, navigation, and the file table.
>>>>>>> 294fd04 (Initialize SITE 1101 portfolio structure and design system)
