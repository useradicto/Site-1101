# Vaqif Seyidzade — SITE 1101

A static portfolio for **SITE 1101: Principles of Information Systems** at ADA University. It introduces Vaqif Seyidzade, a first-year student and competitive programmer, and documents his academic and athletic milestones, three Team 19 course projects, and other work. The site uses semantic HTML, CSS, and vanilla JavaScript; there is no package manager or build step.

GitHub: [useradicto](https://github.com/useradicto)

## Pages and features

- **Home** — Introduction, achievements, coursework highlights, the MMA GOAT Tournament, Contact Me, and Feedback.
- **About** — School progression, olympiad and camp experience, sports, and the interactive Career & Milestone Quest. Government university entrance/state exam scores: **265 points in 9th grade** and **270 points in 11th grade**. IELTS: **7.0 overall**, with **7.5 Listening**, **6.5 Reading**, **6.5 Writing**, and **6.5 Speaking**.
- **Projects** — Project 1 (logic gates, **10.5 / 10**), Project 2 (Hour of Code / Hour of AI at Bilajari School), and Project 3 (EV3 / Mindstorms robotics), each with an embedded YouTube video and a direct watch link. Also includes expandable notes, a link to the [Bobo Sushi Baku website](https://bobosushibaku.netlify.app/), [GitHub](https://github.com/useradicto), and Codeforces profile [lilpluton](https://codeforces.com/profile/lilpluton).
- **MMA GOAT Tournament** — A head-to-head bracket with all-weight-class and division filters, fighter portraits, style notes, left/right arrow or `1`/`2` keyboard picks, round progression, a champion screen, and a champion tally saved in this browser.
- **Theme** — Light and dark themes, with the selected theme saved in the browser’s local storage.
- **Contact Me** — Instagram [@vagifszade](https://instagram.com/vagifszade), [vaqifs.sv@gmail.com](mailto:vaqifs.sv@gmail.com) with a copy-to-clipboard button, and [GitHub](https://github.com/useradicto).
- **Feedback** — Visitors can submit a name and message, with optional topic and rating. Entries are displayed and stored only in the current browser’s local storage; static GitHub Pages does not send them to Vaqif.
- **Responsive embeds** — YouTube videos use 16:9 containers and include direct “Watch on YouTube” links.

## Project structure

```text
index.html                 Home page
about.html                 Biography and Career & Milestone Quest
projects.html              SITE 1101 projects and YouTube embeds
css/
  styles.css               Shared layout, themes, and responsive styles
js/
  main.js                  Theme, navigation, year, and image fallbacks
  mma-bracket.js           MMA GOAT Tournament and local champion tally
  contact-feedback.js      Email copying and browser-local feedback
  gamified-about.js        About-page milestone quest and quiz
  projects.js              Project category filters
assets/
  images/
    favicon.svg
    mark.svg
    project-code.svg
    project-gates.svg
    project-robot.svg
    project-site.svg
    profile.jpg            Optional portrait for the home page
    fighters/               Locally hosted fighter portraits with on-card credits
```

`profile.jpg` is optional and is not included by default. Add Vaqif’s portrait at that path to replace the styled “VS” monogram fallback.

## Run locally

From the repository root, start Python’s built-in static server:

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). Stop the server with `Ctrl+C`. Serving over HTTP is recommended so local storage and relative assets behave consistently. Google Fonts and YouTube videos require an internet connection; each project video also has a direct YouTube link.

The home page’s feedback form stores entries in this browser’s `localStorage`; on a static GitHub Pages deployment, feedback is not sent to the site owner or shared across visitors. Use an external form service or a backend if you need to collect submissions centrally.

## Project videos

The Projects page embeds these three Team 19 videos using `youtube-nocookie.com`. Each video also has a direct YouTube watch link:

| Project | Video | Embed ID | Watch on YouTube |
| --- | --- | --- | --- |
| Project 1 — Logic gates (10.5 / 10) | NOT and AND gates on a breadboard | `r0577YHc6mA` | [Watch Project 1](https://www.youtube.com/watch?v=r0577YHc6mA) |
| Project 2 — Hour of Code / Hour of AI | Bilajari School outreach | `iyg2rI6tQaw` | [Watch Project 2](https://www.youtube.com/watch?v=iyg2rI6tQaw) |
| Project 3 — Robotics | EV3 / Mindstorms line-following project | `P60LoQL7lPM` | [Watch Project 3](https://www.youtube.com/watch?v=P60LoQL7lPM) |

Each iframe has a descriptive title and sits in the shared `.video-embed` 16:9 wrapper. Keep the direct watch link alongside any new embed so visitors still have a route to the video if embedding is unavailable.

The Bobo Sushi Baku website is linked directly at [bobosushibaku.netlify.app](https://bobosushibaku.netlify.app/); the portfolio uses a preview card instead of an iframe, so the link works even if the live site blocks embedding.

The MMA tournament's portraits are stored locally in `assets/images/fighters/`. Each fighter card links to its Wikimedia Commons source and the applicable photo license; the bracket tally is saved only in the current browser.

## Deploy with GitHub Pages

The repository is `useradicto/SITE-1101`. To publish it:

1. Push the site files to the repository’s `main` branch, with `index.html` at the repository root.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and the `/(root)` folder, then save.
5. Wait for the Pages deployment to finish. The project site will be available at [https://useradicto.github.io/SITE-1101/](https://useradicto.github.io/SITE-1101/).

The pages use relative links for local files, so they work both at the project-site URL and in a local preview.
