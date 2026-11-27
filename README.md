# Dhirajkumar Patil — Portfolio

Personal portfolio for **Dhirajkumar Patil, Senior Payments Platform Engineer**.
Built with React 18, TypeScript, Vite, Tailwind CSS, Framer Motion and Lucide icons.

## Folder structure

```
dhiraj-portfolio/
├── index.html                 # HTML shell: SEO meta tags, fonts, JSON-LD
├── public/
│   ├── Dhirajkumar_Patil_Resume.pdf   # served by the "Download resume" buttons
│   └── favicon.svg
├── src/
│   ├── data/profile.ts        # ALL text content lives here (single source of truth)
│   ├── components/            # page sections and UI pieces
│   │   ├── Navbar.tsx  Hero.tsx  HeroNetwork.tsx  About.tsx
│   │   ├── Experience.tsx  Projects.tsx  ProjectDetail.tsx  Mockups.tsx
│   │   ├── Architecture.tsx  Skills.tsx  Credentials.tsx  Contact.tsx
│   │   └── Section.tsx        # shared section shell + scroll reveal
│   ├── diagrams/              # SVG architecture diagrams (conceptual)
│   ├── hooks/useTheme.ts      # dark/light theme + active-section tracking
│   ├── index.css              # design tokens (colors) and base styles
│   ├── App.tsx  main.tsx
├── tailwind.config.js         # maps Tailwind colors/fonts to the design tokens
└── vite.config.ts
```

## Run locally

Requires Node.js 18+ (20 or 22 recommended).

```bash
npm install
npm run dev        # http://localhost:5173
```

## Production build

```bash
npm run build      # type-checks, then outputs static files to dist/
npm run preview    # serves dist/ at http://localhost:4173 to check the build
```

`dist/` is a fully static site. All asset paths are relative, so it can be
hosted anywhere (root domain or sub-folder).

## Deploy to Vercel (recommended)

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: **Vite**. Build command `npm run build`, output directory `dist` (both detected automatically).
4. Click **Deploy**. You get a `*.vercel.app` URL in about a minute.

CLI alternative: `npm i -g vercel`, then `vercel` (preview) and `vercel --prod`.

## Deploy to AWS

**Option A — AWS Amplify Hosting (simplest)**
1. Amplify console → **Host web app** → connect the GitHub repository.
2. Build command `npm run build`, base directory `dist`. Amplify builds and serves it with HTTPS.

**Option B — S3 + CloudFront**
1. `npm run build`.
2. Create an S3 bucket (block public access ON).
3. Upload: `aws s3 sync dist/ s3://YOUR-BUCKET --delete`.
4. Create a CloudFront distribution with the bucket as origin (Origin Access Control), default root object `index.html`.
5. After later deploys, refresh the cache: `aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"`.

## Custom domain

- **Vercel:** Project → Settings → Domains → add `yourname.com`. At your domain registrar, add the records Vercel shows (usually an `A` record to `76.76.21.21` for the root and a `CNAME` to `cname.vercel-dns.com` for `www`). HTTPS is automatic.
- **AWS:** request a certificate in ACM (region `us-east-1`) for your domain, attach it to the CloudFront distribution as an alternate domain name, then point the domain at CloudFront (Route 53 alias record, or a `CNAME` at another registrar).

Once you have a domain, add these to `index.html` for better link previews:
```html
<link rel="canonical" href="https://yourdomain.com/" />
<meta property="og:url" content="https://yourdomain.com/" />
```

## Contact form

The form works without a backend: it opens a pre-filled email in the visitor's
mail app. To receive messages directly instead:

1. Create a free form at https://formspree.io and copy its ID (e.g. `xyzabcd`).
2. Create a `.env` file in the project root:
   ```
   VITE_FORMSPREE_ID=xyzabcd
   ```
3. On Vercel/Amplify, add the same variable under the project's environment variables, then redeploy.

The button then reads **Send message** and posts to Formspree, with success and error messages.

## Updating content

Almost everything is in **`src/data/profile.ts`**:

| To change | Edit |
| --- | --- |
| Name, email, LinkedIn, GitHub, relocation | `profile` |
| Hero heading, intro, stats | `hero` |
| Job history, promotions, bullet points | `experience` |
| Projects and their detail views | `projects` |
| Skills and AI tools | `skills`, `aiTools` |
| Metrics, certifications, education | `highlights`, `certifications`, `education` |

- **New resume:** replace `public/Dhirajkumar_Patil_Resume.pdf` (keep the file name, or update `profile.resume`).
- **Screenshots:** Poshan web-portal screenshots live in `public/screenshots/` (real UI, fictional sample data) and are listed in `PortalScreenshots` in `Mockups.tsx`. Real Android/iOS app screenshots (`poshan-android-*.webp`, `poshan-ios-*.webp`) are listed in `PhoneScreenshots` in the same file.
- **Colors:** edit the tokens at the top of `src/index.css` (dark values on `:root`, light values on `[data-theme='light']`).

Then run `npm run build` (or push to GitHub, and Vercel redeploys automatically).

## Notes

- Mastercard and Fino diagrams are simplified conceptual illustrations, not internal architectures; no confidential details are included.
- The certification credential ID is intentionally not published.
- Dark theme is the default; the visitor's theme choice is remembered in the browser.
