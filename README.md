# Vaqif Seyidzade — SITE 1101

A static portfolio for **SITE 1101: Principles of Information Systems** at ADA University. It introduces Vaqif Seyidzade, highlights his academic and athletic milestones, and documents three Team 19 course projects. The site uses semantic HTML, CSS, and vanilla JavaScript; there is no package manager or build step.

GitHub: [useradicto](https://github.com/useradicto)

## Pages and features

- **Home** — Short introduction, achievements, and links to selected coursework.
- **About** — School progression, olympiad and camp experience, exam scores, sports, and the interactive Career & Milestone Quest.
- **Projects** — Three embedded project videos, category filters, expandable project notes, and a link to the programming and olympiad profile.
- **Theme** — Light and dark themes, with the selected theme saved in the browser’s local storage.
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
```

`profile.jpg` is optional and is not included by default. Add Vaqif’s portrait at that path to replace the styled “VS” monogram fallback.

## Run locally

From the repository root, start Python’s built-in static server:

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). Stop the server with `Ctrl+C`. Serving over HTTP is recommended so local storage and relative assets behave consistently. Google Fonts and YouTube videos require an internet connection; each project video also has a direct YouTube link.

## Project videos

The project page embeds these videos using `youtube-nocookie.com`:

| Project | Embed ID | Watch on YouTube |
| --- | --- | --- |
| Project 1 — Logic gates | `r0577YHc6mA` | [Open video](https://www.youtube.com/watch?v=r0577YHc6mA) |
| Hour of Code / Hour of AI — Bilajari School | `iyg2rI6tQaw` | [Open video](https://www.youtube.com/watch?v=iyg2rI6tQaw) |
| EV3 / Mindstorms robotics | `P60LoQL7lPM` | [Open video](https://www.youtube.com/watch?v=P60LoQL7lPM) |

Each iframe has a descriptive title and sits in the shared `.video-embed` 16:9 wrapper. Keep the direct watch link alongside any new embed so visitors still have a route to the video if embedding is unavailable.

## Deploy with GitHub Pages

The repository is `useradicto/SITE-1101`. To publish it:

1. Push the site files to the repository’s `main` branch, with `index.html` at the repository root.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and the `/(root)` folder, then save.
5. Wait for the Pages deployment to finish. The project site will be available at [https://useradicto.github.io/SITE-1101/](https://useradicto.github.io/SITE-1101/).

The pages use relative links for local files, so they work both at the project-site URL and in a local preview.
