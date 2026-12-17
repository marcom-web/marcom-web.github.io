# Putting the site on a Hostinger subdomain

## What to upload

`marcom-growth-hostinger.zip` holds the whole finished site: pages, stylesheet, scripts, the 3D globe
(three.js), images, fonts and the `.htaccess` settings file. Make it with:

```
npm install
npm run build:hostinger
```

That writes the `hostinger/` folder (the site, ready to upload) and `marcom-growth-hostinger.zip` (the same thing
as one file).

```
index.html                 home page (globe, work, pricing, FAQ, contact)
cleaning.html …            8 industry pages
privacy.html, brief.html   static pages
.htaccess                  Hostinger settings: short addresses, compression, caching
robots.txt, sitemap.xml    for Google
favicon.ico, favicon-64.png, apple-touch-icon.png
assets/                    JavaScript (site code, three.js globe, smooth scroll); names change each build
fonts/                     Montserrat and Roboto
images/                    logo, brand mark, social preview image
images/work/               portfolio screenshots (full size and -640 small versions)
```

## Steps in Hostinger (hPanel)

1. **Websites → your site → Domains → Subdomains**: create the subdomain (e.g. `web`). Note its folder,
   usually `public_html/web`.
2. **Files → File Manager**: open that folder. Delete the default `default.php` / `index.php` if there is one.
3. **Upload** `marcom-growth-hostinger.zip` into that folder, right-click it → **Extract** → extract into the
   same folder (not a new subfolder). `index.html` and `.htaccess` must sit directly in the subdomain's folder.
4. Delete the zip from the server.
5. **Security → SSL**: make sure the subdomain has SSL on, then open `https://your-subdomain/`.

The `.htaccess` file starts with a dot, so File Manager may hide it. It is in the zip; turn on "Show hidden
files" to see it.

## Setting the subdomain's address (for Google)

Until it's set, canonical links, the sitemap and social previews point to `https://marcom-web.github.io/`.
Once the subdomain is final, add it to `.env` (copy `.env.example` if there is no `.env` yet):

```
VITE_SITE_URL=https://web.marcomgrowth.com/
```

Then run `npm run build:hostinger` again and upload the new zip.

## Updating the site later

Run `npm run build:hostinger`, then in File Manager delete the old `assets/` folder (old script files pile up
otherwise), upload the new zip and extract it over the top.
