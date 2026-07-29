# Coregrains — Marketing Website

The official marketing site for Coregrains, an AI, automation, and digital
systems agency.

## Stack

- TanStack Start (React, file-based routing, SSR)
- TypeScript
- Tailwind CSS v4
- Formspree (contact form delivery, no backend required)
- Deployed on Vercel (via Nitro's `vercel` preset)

## Development

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

## Deploying to Vercel

This project builds through Nitro with the `vercel` preset configured in
`vite.config.ts`, which outputs a Vercel-compatible build automatically.
Just connect the repo in the Vercel dashboard (or run `vercel`) — no extra
`vercel.json` is required.

## Contact form

Submissions are sent via [Formspree](https://formspree.io). To point the form
at your own Formspree account, sign up for a free form and replace
`FORMSPREE_FORM_ID` in `src/routes/contact.tsx` with your form's ID.
