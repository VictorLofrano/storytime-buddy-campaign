# Storytime Buddy campaign website

One-page campaign site for the Storytime Buddy student project (Fontys ICT).
Plain HTML, CSS and JavaScript. No build step, nothing to install.

## Files
| File | What it holds | Owner |
|---|---|---|
| `index.html` | All sections, marked A to J in comments | both |
| `style.css` | Colour and font tokens (top of file), layout, animation | Victor |
| `app.js` | Theme toggle, hero tablet, counters, walkthrough, safety checks | Victor |
| `img/` | Real screens from the prototype (from the pitch deck) | Shwet |

## Run it locally
Open `index.html` in a browser. For a local server: `python3 -m http.server` and visit http://localhost:8000.

## Work together without overwriting each other
1. Each person works on their own branch: `git checkout -b victor-hero` or `git checkout -b shwet-research`.
2. Commit small and often with a clear message, e.g. `Shorten research cards on phones`.
3. Open a pull request on GitHub, check the Netlify preview link on a phone, then merge.

## Deploy (Netlify)
Netlify, New site, Import from GitHub, pick this repo. Build command: empty. Publish directory: `.`
Every pull request gets its own preview link. Every merge to `main` updates the live site.

## Before the market
- [ ] Check every claim with Shwet (privacy wording, class numbers, "AI helped" labels)
- [ ] Test at 360, 390 and 1280 px, and on two real phones
- [ ] Run Lighthouse (Chrome dev tools) and note the scores
- [ ] Generate the QR code from the final public link, scan it on two phones, print it large
