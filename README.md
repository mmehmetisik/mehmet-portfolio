# mehmetisik.dev — Personal Portfolio

Professional portfolio website for **Mehmet Işık**, AI Transformation Leader.

🔗 **Live:** [https://mehmetisik.dev](https://mehmetisik.dev)

## About

Showcasing 53+ projects across GenAI & LLM, Machine Learning, Data Engineering & Cloud, AI Applications, NLP, and Data Science. Built to demonstrate technical expertise and real-world impact for international career opportunities.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Styling:** Tailwind CSS v4
- **Build:** Vite
- **Deployment:** Cloudflare Pages (auto-deploy from main branch)
- **Domain:** mehmetisik.dev (Cloudflare Registrar)

## Features

- Dark, type-led design with one accent colour (Geist + Geist Mono)
- Opening animation: scattered points settle into the name (canvas, once per visit, skippable)
- Scroll-driven motion: masked headline reveals, stacking role cards, a pinned four-step "Approach" section
- Interactive point field in the hero; cursor-following light on cards
- Filterable project archive
- Respects `prefers-reduced-motion`; fully responsive

## Project Structure
```
src/
├── data/
│   ├── site.ts        # Everything on the page except the archive (sourced from the CV)
│   └── projects.ts    # Project archive
├── components/v2/     # Intro, Nav, Hero, Proof, Leadership, Approach, Security,
│                      # Recognition, Work, Research, Journey, Archive, Contact
├── hooks/useInView.ts # Intersection Observer helper
└── App.tsx            # Composition root
```

## Development
```bash
npm install
npm run dev
```

## Deployment

Push to `main` branch triggers automatic deployment to Cloudflare Pages.
```bash
git add .
git commit -m "your message"
git push
```

## Contact

- **Email:** mmehmetisik@hotmail.com
- **LinkedIn:** [linkedin.com/in/mehmetisik4601](https://linkedin.com/in/mehmetisik4601)
- **Kaggle:** [kaggle.com/mehmetisik](https://kaggle.com/mehmetisik)
- **GitHub:** [github.com/mmehmetisik](https://github.com/mmehmetisik)
