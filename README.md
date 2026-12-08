# Ambady A | Portfolio

Personal portfolio of Ambady A, Full Stack Developer ([ambady.space](https://ambady.space)). A single-page, dark, red-themed site with a cinematic layout.

## Sections

| Section | Content |
|---|---|
| Hero | Name wordmark over an animated WebGL storm and skyline |
| Story | Professional summary and portrait |
| Arsenal | Skills by category, with a scrolling skill strip |
| Experience | Work history |
| Stats | Years, roles, technologies and certifications |
| Projects | Featured projects, plus other work listed by name |
| Contact | Email form, phone and WhatsApp link |

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router), React 19, TypeScript
- Tailwind CSS 4
- GSAP for scroll animations, OGL for the hero shader
- EmailJS for the contact form
- Fonts: Dela Gothic One and Space Mono, loaded with `next/font`

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Type check |

## Environment variables

The contact form needs these values in `.env.local`:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID=your_autoreply_template_id
```

Add the same variables to the Vercel project settings for production. `NEXT_PUBLIC_` values are visible in the browser, so never put a private key in them.

## Email templates

The email designs are stored in the EmailJS dashboard, not served by this app. The copies in [`docs/email-templates`](docs/email-templates) are the source:

- `enquiry.html`: the notification sent to the site owner
- `auto-reply.html`: the reply sent to the visitor

After editing a file, paste it into the matching template in EmailJS. The templates use the form fields `name`, `email`, `countryCode`, `phone` and `message`.

## Editing content

Most content lives in [`src/data/portfolio.ts`](src/data/portfolio.ts): contact details, summary, experience, projects, skills and certifications. `otherProjects` holds the name-only project list.

Some text is written in the components:

| Text | File |
|---|---|
| Hero tagline | `src/components/sections/Hero.tsx` |
| Stats years and notes | `src/components/sections/Stats.tsx` |
| Contact headline and WhatsApp message | `src/components/sections/Contact.tsx` |
| Page title and description | `src/app/layout.tsx` |

## Project structure

```text
src/
  app/                  Layout, page, global styles and favicon
  components/
    effects/            Hero shader, scroll reveal and section label
    sections/           One component per page section
    ui/                 Country code dropdown
    Navbar.tsx
    Footer.tsx
  data/portfolio.ts     Site content
public/                 Icon and images
docs/email-templates/   EmailJS template sources
```

## Portrait

The Story section shows `public/images/ambady-story.jpg` with a red filter applied in CSS (`About.tsx`). The image has a red background and a brightened hoodie so that details survive the filter. A replacement photo may need the same treatment.
