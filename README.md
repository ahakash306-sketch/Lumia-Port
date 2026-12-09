# Akash — portfolio

A dependency-free static portfolio. All runtime assets are local; no installation or build step is required.

## Preview

From this folder, run `python3 -m http.server 4173`, then open `http://localhost:4173`.
Use a web server rather than opening the HTML file directly so the security policy and media work consistently.

## Publish with GitHub Pages

Upload the contents of this folder to your repository root. Configure GitHub Pages to publish the root of the selected branch. Relative asset URLs work under a project repository path; hash routes do not require server rewrites. Enable HTTPS on the published site.

## Files

- `index.html`: document shell, font preloads, security policy.
- `app.js`: navigation, layout rendering, and motion.
- `case-pages.js`: the three case studies and overview details.
- `style.css`: responsive layouts and typography.
- `assets/images`, `assets/icons`, `assets/videos`, `assets/fonts`: only referenced runtime media, plus the required font license.

The assets folder contains no design reference screenshots or unused source images. Case-study screenshots and persona images remain because they are published content. Images use WebP and PNG, fonts use WOFF2, and videos use compressed H.264 MP4. The original editing project and uncompressed assets are not included.

## BUSEit prototype link

The **View MVP Prototype** link is disabled until a destination is supplied. Add the URL in `case-pages.js` and remove the disabled attributes when ready.

## Licenses

Bundled Google Sans Flex fonts retain their SIL Open Font License in `assets/fonts/OFL.txt`. Portfolio copy, artwork, and third-party brand marks retain their respective ownership; no new license is granted for those materials.
