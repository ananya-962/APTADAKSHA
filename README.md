# APTADAKSHA

Marketing site for APTADAKSHA. It is a static React app. The contact form opens the visitor’s own email app. There is no server and no database.

Replace the public details in [src/content/site.js](src/content/site.js) before launch:

- `email` is currently `hello@example.com`
- `phone` and `locations` are placeholders
- The founder page has no name until you add one

## Run locally

```bash
npm install
npm run dev
```

Open the address Vite prints, usually `http://localhost:5173`.

```bash
npm run build
npm run preview
```

## Host on Cloudflare Pages

1. Create a free Cloudflare account.
2. In Cloudflare Pages, create a project and connect the GitHub repository `ananya-962/APTADAKSHA`.
3. Build command: `npm run build`
4. Build output directory: `dist`
5. Production branch: `main`

Each push to `main` republishes the site.

## Point the Wix domain at Cloudflare

The domain stays registered at Wix. The site is not built in the Wix editor.

1. After the Pages project exists, add the custom domain in Cloudflare.
2. Cloudflare shows two nameservers.
3. In Wix, open the domain settings and replace the nameservers with those two.
4. Wait for DNS to update. Cloudflare then issues the certificate.

`public/_redirects` is copied into the build so refresh works on inner pages such as `/contact`.

## Contact form

The address is the `email` value in `src/content/site.js`. Submit builds a `mailto:` link. The visitor sends the message from their own inbox.
