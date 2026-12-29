# Anvesha Srivastava · Portfolio

Personal portfolio of Anvesha Srivastava, Software Engineer at Agoda. Live at [anveshas.vercel.app](https://anveshas.vercel.app/).

Single-page site with sections for experience, featured projects (with architecture diagrams), skills, achievements, education and contact.

## Tech stack

- **React 18** + **Vite 4**
- **Tailwind CSS 3** for styling
- **Framer Motion** for subtle scroll reveals (disabled automatically when the visitor prefers reduced motion)
- **EmailJS** for the contact form (optional; falls back to the visitor's mail app)

## Getting started

```bash
git clone https://github.com/anveshas/Portfolio.git
cd Portfolio
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build locally
```

## Editing content

All text (profile, experience, projects, skills, achievements, education and links) lives in
[`src/constants/index.js`](src/constants/index.js). Wrap words in `**double asterisks**` to emphasise them.

## Contact form (optional)

Create a `.env` file in the project root (see `.env.example`):

```bash
VITE_APP_EMAILJS_SERVICE_ID=your_service_id
VITE_APP_EMAILJS_TEMPLATE_ID=your_template_id
VITE_APP_EMAILJS_PUBLIC_KEY=your_public_key
```

Set the same variables in your hosting provider (e.g. Vercel project settings). Without them, submitting the form opens
the visitor's email app with the message pre-filled.

## Project structure

```
src/
  App.jsx               page layout
  constants/index.js    all portfolio content
  components/           one component per section, plus Reveal (animation) and RichText (emphasis)
  hoc/SectionWrapper    shared section layout
public/                 favicon, robots.txt, sitemap.xml
```

The original 3D template components (`src/components/canvas/`, `Loader.jsx`, `Feedbacks.jsx`) and their models in
`public/desktop_pc` and `public/planet` are kept in the repository but are no longer rendered.
