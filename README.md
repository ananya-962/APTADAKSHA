# APTADAKSHA

Marketing site for APTADAKSHA. It is a static Angular app. The contact form opens the visitor’s own email app. There is no server and no database.

Replace the public details in [src/app/content/site.ts](src/app/content/site.ts) before launch:

- `email` is currently `hello@example.com`
- `phone` and `locations` are placeholders
- The founder page has no name until you add one

## Run locally

```bash
npm install
npm run dev
```

Open the address Angular prints, usually `http://127.0.0.1:5173`.

```bash
npm run build
```

The production files are written to `dist`.

## Host on Cloudflare Pages

The live project is a direct upload, so a GitHub push does not republish the site. From this folder, after a build:

```bash
npx wrangler pages deploy dist --project-name aptadaksha
```

If the project is later connected to GitHub, use:

- Build command: `npm run build`
- Build output directory: `dist`
- Production branch: `main`

## Point the domain at Cloudflare

The domain stays registered at Wix. The site is not built in the Wix editor.

1. In Cloudflare, the zone for `aptadaksha.com` uses nameservers `elisabeth.ns.cloudflare.com` and `ezra.ns.cloudflare.com`.
2. DNS has proxied CNAME records for `@` and `www`, both targeting `aptadaksha.pages.dev`.
3. The Pages project lists `aptadaksha.com` and `www.aptadaksha.com` as custom domains.

`public/_redirects` is copied into the build so refresh works on inner pages such as `/contact`.

## Contact form

The address is the `email` value in `src/app/content/site.ts`. Submit builds a `mailto:` link. The visitor sends the message from their own inbox.
