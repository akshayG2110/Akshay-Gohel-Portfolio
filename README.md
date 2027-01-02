# Akshay Gohel — Developer Portfolio

Personal portfolio website for **Akshay Gohel**, Full Stack Web Developer based in Bhavnagar, Gujarat, India.

**Live Site:** [https://akshay-gohel-portfolio.vercel.app](https://akshay-gohel-portfolio.vercel.app)

## Tech Stack

- **Framework:** React 18, TypeScript, Vite 6
- **Styling:** Tailwind CSS 3 (light & dark mode)
- **Motion & Icons:** Framer Motion, Lucide React
- **Contact Form:** EmailJS (`@emailjs/browser`)
- **Deployment:** Vercel

## Project Structure

```text
src/
├── components/       # Page sections, modals, navigation, and shared UI primitives
│   └── ui/           # Reusable Button, Card, Section, SectionHeading, and Tag components
├── data/             # Portfolio copy, FAQ schema content, and project catalog
├── utils/            # Helper utilities (project link resolution)
├── App.tsx           # Root application layout
├── index.css         # Tailwind directives and design tokens
└── main.tsx          # React entry point
```

## Local Development

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env` and fill in your EmailJS keys:

   ```env
   VITE_EMAILJS_SERVICE_ID=
   VITE_EMAILJS_TEMPLATE_ID=
   VITE_EMAILJS_PUBLIC_KEY=
   ```

3. **Start the dev server**

   ```bash
   npm run dev
   ```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local Vite development server |
| `npm run build` | Build production bundle to `dist/` |
| `npm run lint` | Run ESLint across the repository |
| `npm run preview` | Preview the production build locally |

## SEO & Structured Data

`index.html` includes canonical metadata, Open Graph and Twitter card tags, and JSON-LD structured data (`Person`, `WebSite`, `ProfessionalService`, and `FAQPage`).

## Contact

- **Email:** [akshaygohel909@gmail.com](mailto:akshaygohel909@gmail.com)
- **LinkedIn:** [linkedin.com/in/akshay-gohel-234744285](https://www.linkedin.com/in/akshay-gohel-234744285)
- **GitHub:** [github.com/akshayG2110](https://github.com/akshayG2110)
