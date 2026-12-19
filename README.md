# Adithya N H Portfolio

A responsive portfolio built with Next.js 14, React, TypeScript, Tailwind CSS, Framer Motion, GSAP, and React Three Fiber.

## Requirements

- Node.js 18.17 or newer
- npm

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` to view the site.

## Build and checks

```bash
npm run type-check
npm run lint
npm run build
npm run start
```

## Portfolio content

- Update personal links, resume path, contact endpoint, canonical site URL, and avatar model path in `src/config/portfolio.ts` or the matching variables in `.env.local`.
- Update the sitemap URL in `public/robots.txt` to match `NEXT_PUBLIC_SITE_URL` when deploying to a different domain.
- Add or edit projects in `src/data/projects.ts`. Each project needs a unique lowercase kebab-case slug. Add GitHub and live demo URLs only when they are confirmed.
- Add certifications in `src/data/certifications.ts` with a name, issuer, optional date, and optional credential URL.
- Update the skill categories in `src/data/skills.ts` and project-based experience entries in `src/data/experience.ts`.
- Place the resume PDF at the configured public path, such as `public/resume/adithya-nh-resume.pdf`.
- Place a GLB or GLTF model under `public/` and set `avatar.modelPath` to its public URL. The hero uses an abstract 3D placeholder when no model is configured.

Copy `.env.example` to `.env.local` and set values for your deployment. The contact form posts to the built-in `/api/contact` route by default. To deliver messages, create a Resend API key, verify a sender domain in Resend, and set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (an address on that verified domain), and `CONTACT_TO_EMAIL`. Keep `RESEND_API_KEY` server-side and add these values to your deployment's environment settings as well. If email delivery is not configured, the form directs visitors to the public email link.
