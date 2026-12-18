# Spectrum Infrastructure — website (React + Vite)

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
```

## Build for hosting
```bash
npm run build      # output in dist/
```
Upload the contents of `dist/` to the server (public_html).

Because the site uses clean URLs (`/about`, `/projects/...`), the server must send every
unknown path to `index.html`. On Apache/cPanel add this `.htaccess` in the same folder:

```
RewriteEngine On
RewriteBase /
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```
(Already included in `public/.htaccess`, so it is copied into `dist/` automatically.)

If you cannot add rewrites, build with hash URLs instead: `VITE_HASH_ROUTER=1 npm run build`.

## Where to edit content
- `src/data/site.js` — company details, address, phones, emails, partners, directors,
  registrations, turnover, clients, plant & machinery.
- `src/data/projects.js` — every project (title, sector, location, cost, area, photos),
  ongoing projects and other works. Add a project by adding an object and putting its
  photo in `public/images/projects/<name>.jpg`.
- `src/styles.css` — colours at the top (`--navy-*`, `--blue`, `--green` come from the logo).
- `public/brand/` — logo files (full, horizontal, white versions) and favicon.

## Forms
The Contact and Careers forms open the visitor's email app (mailto). To receive enquiries
directly, connect them to a PHP mailer, EmailJS, or your own API in
`src/pages/Contact.jsx` and `src/pages/Careers.jsx`.
