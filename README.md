# Archisman Chakraborty, portfolio

Next.js, React, TypeScript, Tailwind CSS and Motion.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # check before deploying
```

## Add your files

Use these exact names. Images can be `.avif`, `.webp`, `.jpg` or `.png`. Each one replaces its placeholder the next time you build, or when you refresh in development.

| File | Where it appears | Shape |
| :--- | :--- | :--- |
| `public/images/portrait.jpg` | Home, top | Square, 1200 px or wider |
| `public/images/about.jpg` | About | Square, 1200 px or wider |
| `public/images/projects/curebird.jpg` | Home, Work, case study | Landscape 16:9, 1920 px wide |
| `public/images/projects/oryonix.jpg` | same | same |
| `public/images/projects/progynova-ai.jpg` | same | same |
| `public/images/projects/skilltrx.jpg` | same | same |
| `public/images/projects/assocads.jpg` | same | same |
| `public/files/resume.pdf` | Resume buttons appear once it exists | PDF |

## Change things

- Text about you: `content/profile.ts`
- Projects and research: `content/projects.ts`
- Fonts: `app/fonts.ts`
- Colors: the top of `app/globals.css`

## Settings

Copy `.env.example` to `.env.local`. The contact form needs `RESEND_API_KEY`. Without it, visitors are offered their own email app.
