# ML Engineer Portfolio

A sleek, full-stack personal portfolio built with **Next.js 14**, **Prisma**, and **PostgreSQL** — designed for Data Scientists and ML Engineers.

## ✨ Features

- **Homepage** — Animated hero with typewriter effect, About + Skills, Featured Projects, Contact form
- **Projects page** — Full project grid with tags, GitHub & demo links
- **Blog** — Article listing + individual post pages
- **REST API** — `/api/contact`, `/api/projects`, `/api/blogs`
- **Database** — PostgreSQL + Prisma ORM (Projects, Blog posts, Contact messages)
- **Design** — Dark theme, monospace aesthetic, acid-green accents, smooth animations

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` with your database URL and optional email credentials.

### 3. Set up the database

```bash
# Push the Prisma schema to your database
npm run db:push

# (Optional) Open Prisma Studio to manage data
npm run db:studio
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── page.tsx              # Homepage
│   ├── layout.tsx            # Root layout + fonts
│   ├── globals.css           # Global styles
│   ├── projects/
│   │   └── page.tsx          # All projects
│   ├── blog/
│   │   ├── page.tsx          # Blog listing
│   │   └── [slug]/page.tsx   # Individual post
│   └── api/
│       ├── contact/route.ts  # POST contact form
│       ├── projects/route.ts # GET/POST projects
│       └── blogs/route.ts    # GET/POST blog posts
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── HeroSection.tsx
│   ├── AboutSection.tsx
│   ├── FeaturedProjects.tsx
│   └── ContactSection.tsx
├── lib/
│   └── prisma.ts             # Prisma client singleton
└── prisma/
    └── schema.prisma         # Database schema
```

## 🔌 API Reference

### `POST /api/contact`
Submit a contact form message.

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "subject": "Project Inquiry",
  "message": "I'd love to discuss a project..."
}
```

### `GET /api/projects?featured=true`
Returns all projects (optionally filtered by `featured`).

### `POST /api/projects`
Add a new project (add auth middleware in production).

### `GET /api/blogs?tag=NLP`
Returns published blog posts (optionally filtered by tag).

## 🗄️ Database Setup

The schema includes three models:

- **Project** — title, description, tags, github/demo URLs, featured flag
- **Blog** — title, slug, excerpt, content, tags, published status
- **Contact** — name, email, subject, message, read status

To connect the DB in API routes, uncomment the Prisma imports in each `route.ts` file.

## 🚢 Deployment

### Vercel (recommended)

1. Push your code to GitHub
2. Import the repo at [vercel.com](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy — Vercel auto-detects Next.js

### Database options
- **Vercel Postgres** — easiest, free tier available
- **Supabase** — free PostgreSQL with dashboard
- **Railway** — simple PostgreSQL hosting
- **Neon** — serverless Postgres, generous free tier

## 🎨 Customization

1. **Your name/info** — Search for `Alex Chen` and replace throughout
2. **Projects** — Add real projects to the DB via Prisma Studio or the API
3. **Blog posts** — Add posts via Prisma Studio
4. **Colors** — Change `accent` in `tailwind.config.js` (`#c8f000` → your color)
5. **Fonts** — Update fonts in `app/layout.tsx`
6. **Social links** — Update GitHub/LinkedIn/Twitter in `Footer.tsx` and `AboutSection.tsx`

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14, React 18, Tailwind CSS |
| Backend | Next.js API Routes |
| Database | PostgreSQL |
| ORM | Prisma |
| Fonts | DM Serif Display, JetBrains Mono, DM Sans |
| Hosting | Vercel |
