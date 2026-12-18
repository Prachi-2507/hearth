# Hearth: five tools, one home

One app for Projects, Clients, Finance, Hiring and Sales, built on a small shared design system.

## Run locally
No build step. Either open `index.html` in a browser, or serve the folder:

    npx serve .
    # or: python3 -m http.server 8000

## Files
- `index.html`  page shell
- `styles.css`  design tokens (colour, type scale, spacing) and the 8 components
- `app.js`      sample data, role-based navigation, and the screens (Home, Before the call, Design system)

## Screens (hash routes)
- `#home`  what needs attention today across all five areas
- `#call/acme`  pre-call client page (last client message, waiting on client vs on us)
- `#design`  design system
- `#projects`, `#clients`, `#finance`, `#hiring`, `#sales`

## Roles
Use "Viewing as" in the sidebar. The Editor role sees only Projects and Clients.

## Design rule
Blue = waiting on the client. Amber = waiting on us.

## Deploy
- Netlify: drag this folder onto app.netlify.com/drop
- Vercel: run `npx vercel` in this folder
- GitHub Pages: push to GitHub, then Settings > Pages > deploy from `main` / root
