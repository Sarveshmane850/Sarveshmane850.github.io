# Sarvesh Mane — Portfolio

A motion-led portfolio for a QA Automation Engineer who builds AI on the side. Cobalt, bone and graphite with one hot "signal" orange, Fraunces display type, a 3D multi-agent graph with a live agent-trace card in the hero, a bento skills grid, and a pinned horizontal gallery of case studies.

**Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · React Three Fiber · Lenis · Lucide

## Run it

You need **Node.js 20 or newer**. On Windows, install the LTS version from https://nodejs.org, then reopen your terminal.

```bash
cd ai-engineer-portfolio
npm install
npm run dev        # open http://localhost:3000
```

## Make it yours: edit one file

Everything personal lives in **`src/content/site.ts`**. Replace every `[PLACEHOLDER]`:

| What | Where in `site.ts` |
|---|---|
| Name, email, LinkedIn, GitHub, live URL | `site` |
| Availability badge (on/off + label) | `site.availability` |
| Portrait | put `portrait.jpg` in `/public`, set `site.portrait = "/portrait.jpg"` |
| Hero headline, intro, agent-trace lines | `hero` |
| "By day / By night" split section | `sides` |
| About statement, columns, facts | `about` |
| Skills | `skills` |
| Projects (all case-study content) | `projects` |
| AI Lab (personal AI projects) | `labProjects` |
| Timeline | `journey` |
| Contact copy | `contact` |

### Projects
Each project has a `status` badge (`work`, `research`, `live`, `in-progress` or `concept`) and a `links` list.
- A link with `href: null` shows a labelled **"pending"** state instead of a broken link. Paste the GitHub URL to turn it on.
- Work projects that can't be shared use `privateNote` instead of links.
- No metrics are included on purpose. Only add numbers you can back up.

Until your LinkedIn and GitHub URLs are set, the contact links point to the platform home pages so nothing breaks.

## Deploy (GitHub Pages: https://sarveshmane850.github.io)

GitHub builds and publishes the site for you on every push, so no local Node.js is needed.
The build workflow is included as `deploy-workflow.yml` (step 3 puts it where GitHub expects it).

1. Sign in to GitHub as **Sarveshmane850** and create a **new public repository** named exactly
   `Sarveshmane850.github.io`. Don't add a README, .gitignore or licence.
2. Upload the project: on the empty repo page click **uploading an existing file**, drag **everything
   inside** the `ai-engineer-portfolio` folder into the page, and click **Commit changes**.
   Don't upload `node_modules`, `.next` or `out` if they exist.
3. Add the build workflow: click **Add file → Create new file**, type the name
   `.github/workflows/deploy.yml` (the slashes create the folders), open `deploy-workflow.yml` from this
   folder in Notepad, copy everything, paste it in, and click **Commit changes**.
4. Go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
5. Open the **Actions** tab and wait for "Deploy to GitHub Pages" to turn green (about 2 minutes).
   If it ran before step 4, click it and choose **Re-run all jobs**.
6. The site is live at **https://sarveshmane850.github.io**.

Every later change: edit or re-upload the files on GitHub, and the site redeploys automatically.

**Using a different repo name?** It will be served from `https://sarveshmane850.github.io/<repo>/`,
which needs a base path. Easiest is to keep the name above, or use Vercel instead.

**Vercel alternative:** sign in at vercel.com with GitHub, choose **Add New → Project**, import the
repo, and click **Deploy**. No settings to change. Then set `site.url` in `src/content/site.ts` to the
Vercel address so the SEO tags match.

## Structure

```
src/
  app/            layout (SEO + JSON-LD), page, globals.css, icon, robots, sitemap
  content/site.ts ← all editable content
  components/
    Hero.tsx (+ agent trace)  AgentGraph.tsx (R3F)  Marquee.tsx  About.tsx  Skills.tsx (bento)
    Projects.tsx (horizontal gallery + case-study dialog)  ProjectVisual.tsx (per-project SVGs)
    Journey.tsx  Contact.tsx  Footer.tsx  Nav.tsx
    Loader.tsx  Cursor.tsx  SmoothScroll.tsx
    ui/  Reveal, SplitText, ScrambleText, Magnetic, Eyebrow, BrandIcons
```

## Motion and accessibility

- Lenis smooth scroll, staggered line reveals, verbs that underline in turn, a scroll-lit About statement, a tilting portrait card, spotlight hover on skill cards, a pinned sideways project gallery on desktop (a simple stack on tablet and mobile), headings that decode from random characters, magnetic buttons, and a contact section light that follows the pointer. The cursor dot only appears on mouse devices.
- The intro loader plays once per session.
- `prefers-reduced-motion` turns off smooth scroll, the loader, the 3D rotation, the cursor and the reveals.
- Skip link, keyboard-reachable everything, focus-trapped case-study dialog (Esc closes it), and a nav that recolours to stay readable over each section.
- The 3D graph pauses when off-screen and falls back to a static SVG if WebGL is unavailable.

## Tweak the look

Colours and fonts are design tokens in `src/app/globals.css` (`@theme`): `--color-cobalt`, `--color-bone`, `--color-graphite`, `--color-signal`, and the three font families (Fraunces, Geist, Geist Mono). Change a token and the whole site follows.
