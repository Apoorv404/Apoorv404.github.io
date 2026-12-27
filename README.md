# Apoorv Jadhav’s portfolio

[**Visit the portfolio**](https://apoorvjadhav.is-a.dev/) · [About](https://apoorvjadhav.is-a.dev/#/about) · [Experience](https://apoorvjadhav.is-a.dev/#/experience) · [Projects](https://apoorvjadhav.is-a.dev/#/projects) · [Certifications](https://apoorvjadhav.is-a.dev/#/certifications) · [Contact](https://apoorvjadhav.is-a.dev/#/contact)

I built this portfolio with React 19, React Bootstrap, and Vite. On the home page, you can download my résumé or select a skill to see which tools I use together. About covers my education and interests. Experience has my work timeline, and Certifications groups my credentials and achievements.

## Featured projects

| [InkMyCV](https://inkmycv.onrender.com/) | [TomaTidy](https://apoorvjadhav.is-a.dev/TomaTidy/) |
| --- | --- |
| [![InkMyCV résumé preview with an ATS score and AI feedback](public/projects/inkmycv.png)](https://inkmycv.onrender.com/) | [![TomaTidy Kanban board, daily planner and Pomodoro timer](public/projects/tomatidy.png)](https://apoorvjadhav.is-a.dev/TomaTidy/) |
| Build a résumé, check ATS readiness, and export a watermark-free PDF. | Organize tasks on a Kanban board, schedule time in a daily planner, and focus with a Pomodoro timer. |
| [Live demo](https://inkmycv.onrender.com/) · [Source code](https://github.com/Apoorv404/InkMyCV) | [Live demo](https://apoorvjadhav.is-a.dev/TomaTidy/) · [Source code](https://github.com/Apoorv404/TomaTidy) |

The [Projects page](https://apoorvjadhav.is-a.dev/#/projects) also includes a quantum image classifier, a workout tracker, and a Wi-Fi speed complaint bot.

## Run locally

Use Node.js 26 to match the deployment workflow, with npm installed.

```sh
git clone https://github.com/Apoorv404/Apoorv404.github.io.git
cd Apoorv404.github.io
npm ci
npm run dev
```

Open the URL printed by Vite, usually [http://localhost:5173](http://localhost:5173). No environment variables are required to start the site.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check JavaScript and JSX with ESLint. |
| `npm test` | Run unit tests for visit recording, read-only refreshes, and error handling. |
| `npm run build` | Build the production site in `dist/`. |
| `npm run test:e2e` | Test navigation, responsive layouts, browser history, and page recovery against the production build. |
| `npm run preview` | Serve the production build locally after building. |

Run `npm run build` before `npm run test:e2e`. Playwright starts its own preview server on `127.0.0.1:4173` and uses Google Chrome locally. The browser tests intercept visitor requests so they don’t count as real visits.

## Update the portfolio

- **Navigation** — [App.jsx](src/App.jsx) defines the page order. Home loads immediately and the other [pages](src/pages) load on demand. [useNavigation](src/hooks/useNavigation.js) handles hash links such as `#/projects` without server redirects.
- **Layout** — Keep page styles beside their pages in [src/pages](src/pages) and shared UI in [src/components](src/components). [Hooks](src/hooks) manage navigation, role rotation, and visitor totals. [connectionPaths.js](src/utils/connectionPaths.js) calculates the lines between skills.
- **Projects** — Edit `featuredProjects` or `otherProjects` in [projects.js](src/data/projects.js). Featured cards use 1200 × 630 images from [public/projects](public/projects) and descriptive alt text. Omit `demo` to disable the Live Demo button.
- **Work and credentials** — Keep [experience](src/data/experience.js) and [certifications](src/data/certifications.js) in reverse chronological order. The certifications file also lists achievement badges.
- **Profile** — Edit [profile.js](src/data/profile.js) for the introduction, résumé link, rotating roles, logos, hobbies, and contact details. Update [education](src/data/education.js) and [footer links](src/data/socialLinks.js) separately.
- **Tech stack** — Keep skill names consistent across the groups, connections, and examples in [techStack.js](src/data/techStack.js).
- **Contact** — The form uses Formspree. If you fork the site, replace the form ID in [Contact.jsx](src/pages/Contact.jsx) with your own before testing submissions.

## Optional visitor counter

Leave `VITE_API_URL` unset to hide the counter. To preview a real total without recording a visit, create `.env.development.local` with your API’s base URL and restart the development server.

```dotenv
VITE_API_URL=https://api.example.com
VITE_VISITS_READ_ONLY=true
```

With read-only mode off, [the counter](src/visits.js) records one `POST /api/visit` per tab session using session storage. It refreshes via `GET /api/visits?days=1` every 30 seconds while the tab is visible. Both endpoints should return JSON with a nonnegative integer `totalVisits`.

## Deploy to GitHub Pages

Set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. To enable the production counter, set the repository variable `VITE_API_URL` before building.

The [deployment workflow](.github/workflows/deploy.yml) runs on pushes to `main` unless the changes are limited to Markdown files and the root `LICENSE`. It runs ESLint and unit tests, builds the site, then tests the production build in headless Chromium. It publishes `dist/` only after all checks pass.

For a manual deployment, open **Actions → Deploy Vite App to GitHub Pages → Run workflow** and select `main`.

## Contributing

Contributions are welcome. Fork the repository and open a pull request with your changes.

## License and privacy

This project is licensed under the MIT License. Please ask before reusing my personal content.

The live website collects visitors’ IP addresses and other information for analytics.
