# TechLance

Marketing website for **TechLance**, a premium digital agency offering web development, cloud engineering, AI/ML, UI/UX design, and digital transformation services.

Built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4, shadcn/ui
- **Animation:** Framer Motion
- **Database:** Prisma + SQLite (optional)
- **Icons:** Lucide React

## Getting Started

### Prerequisites

- Node.js 18+
- npm (or Bun)

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production

```bash
npm run build
npm run start
```

> The production start script expects Bun. With Node only, run:
> `NODE_ENV=production node .next/standalone/server.js`

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server on port 3000 |
| `npm run build` | Build for production (standalone output) |
| `npm run start` | Run production server |
| `npm run lint` | Run ESLint |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:push` | Push schema to database |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:reset` | Reset database |

## Database (Optional)

1. Create a `.env` file in the project root:

```env
DATABASE_URL="file:./dev.db"
```

2. Generate the client and push the schema:

```bash
npm run db:generate
npm run db:push
```

## Project Structure

```
src/
├── app/              # Next.js App Router pages and layouts
├── components/       # Page sections and UI components
│   └── ui/           # shadcn/ui primitives
├── hooks/            # Custom React hooks
└── lib/              # Utilities and database client
prisma/               # Prisma schema
public/               # Static assets
```

## Page Sections

- Hero
- Clients
- Services
- About
- Process
- Portfolio
- Testimonials
- Statistics
- CTA Banner
- Footer

## License

Private project.
