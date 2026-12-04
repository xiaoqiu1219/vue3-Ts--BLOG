# JCC's Blog — Cyber Space

A responsive personal blog starter built with React 18, Webpack 5, Tailwind CSS and Framer Motion.

## Run locally
```bash
npm install
npm start
```
Open http://localhost:3000

## Production build
```bash
npm run build
```
Output: `dist/`

## Pages
- `/` Home
- `/articles` Article list
- `/article/:id` Article detail
- `/archive` Timeline archive
- `/categories` Categories
- `/tags` Tag cloud
- `/about` About

## Customize
- Edit article content in `src/data.js`.
- Replace avatar initials in `src/components.jsx` and `src/App.jsx`.
- Replace Unsplash image URLs with your own images.
- Theme tokens are in `tailwind.config.js`; visual styles are in `src/styles.css`.

## Notes
The demo uses remote Unsplash images and placeholder profile/music data. Add a CMS or API (for example, a headless CMS or your own Node service) when you want persistent article management, authentication, comments, and real playback.

## Markdown and visual effects
- Markdown rendering with GFM tables/lists, syntax highlighting, and KaTeX math.
- Code-block copy buttons and Markdown source/reading tabs.
- Animated Canvas starfield, reading progress, immersive reading mode, glow toggle, and back-to-top control.

## Internationalization and themes
- Chinese/English UI copy and article metadata are switched with the sidebar language selector; the document language attribute follows the selected language.
- Language and theme preferences persist in localStorage.
- Themes: Cyber Space (purple/blue), Golden Dusk (black/gold), and Arctic Blue.
- Pointer star trails, card tilt, magnetic CTAs, focus reading, progress indicator, and glow mode.
- Article detail includes heading anchors, table of contents, and previous/next navigation.

## V4 additions

- **Personal skill map**: radar-style graphic and animated skill bars live on the About page. The values are illustrative placeholders; edit the `skills` array in `src/App.jsx` to reflect your real abilities.
- **First-visit loader**: a starfield loading screen appears once per browser session.
- **Floating mascot**: the bottom-right companion uses `public/mascot-transparent.png` (transparent cutout) and has local-only wave, heart, and sleep actions. Without an API key, it stays in local interaction mode.
- **Optional AI chat**: open the mascot settings to enter a model name, API base URL, and API key. The key is held only in page memory and is cleared on refresh; it is not saved to localStorage. Requests are sent from the browser directly to the configured OpenAI-compatible `/chat/completions` endpoint, so the provider must allow browser CORS requests. Do not use this browser-only setup to expose a production secret; for a public deployment, proxy requests through your own backend.

The sample skill percentages are display data, not an assessment of actual proficiency.
