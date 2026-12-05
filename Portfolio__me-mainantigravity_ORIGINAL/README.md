# Karthick M — Cybersecurity Portfolio

Interactive 3D cybersecurity portfolio built with vanilla HTML5, CSS3, JavaScript,
and Firebase Firestore.

## Sections

1. **Home** — Hero section with profile portrait (`karthick.jpeg`), circular 3D neon frame, and typewriter career focus
2. **Education** — Degree details (`B.Sc Computer Science with Cyber Security`, [DR SNS Rajalakshmi College of Arts and Science](https://drsnsrcas.ac.in))
3. **Skills** — Filterable technical skill categories across Programming, Databases, Linux, Networking, Cloud & IAM, AI Tools, DevOps, Security Tools, and Future Learning
4. **Projects** — 3D project cards with preview visuals and an interactive project detail modal
5. **Certificates** — 3D flip certification card (`Mastering Linux` — ByteLyn.com)
6. **GitHub Activity** — GitHub stats, top languages, and contribution graph (`Karthickxhack`)
7. **Contact** — Validated Firebase Firestore contact form with honeypot, cooldown, `mailto:` fallback, and embedded map

## Run Locally

Open `index.html` directly in your browser, or serve the folder with any static file server (such as VS Code Live Server).

## Deployment & Security Headers

This is a static website with entry point `index.html` and no build step. Host over HTTPS on any static hosting provider and configure these HTTP response headers on your host:

- `Strict-Transport-Security: max-age=31536000; includeSubDomains`
- `Content-Security-Policy` with `frame-ancestors 'none'` (or `X-Frame-Options: DENY`)
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), geolocation=(), payment=()`

## Firebase Setup

See [`FIREBASE_SETUP.md`](./FIREBASE_SETUP.md) and [`firestore.rules`](./firestore.rules) for Firestore rules, production domain setup, and App Check instructions.
