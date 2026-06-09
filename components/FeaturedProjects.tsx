import Link from 'next/link'

// Static featured projects for homepage (DB-backed on /projects page)
const featured = [
  {
    title: 'MedBook - Doctor Appointment Booking App',
    description: 'Healthcare SaaS app with a 3-step booking flow — doctor selection, scheduling, and patient registration. Built with Context API and useReducer for global state management and a reusable custom validation hook.',
    tags: ['React', 'Context API', 'Custom Hooks', 'CSS Grid', 'Vercel'],
    github: 'https://github.com/yourusername/medbook',
    demo: 'https://your-medbook-vercel-url.vercel.app',
  },
  {
    title: 'SafeBirth - Maternal Health Emergency Detection',
    description: 'Bilingual maternal healthcare platform (English & Telugu) with a clinical decision engine using 14 WHO/FOGSI-aligned rules. Classifies pregnancy symptoms into Emergency, Monitor, or Normal in under 5ms with one-tap emergency calling.',
    tags: ['Next.js 14', 'TypeScript', 'Prisma ORM', 'Tailwind CSS', 'Neon'],
    github: 'https://github.com/yourusername/safebirth',
    demo: 'https://your-safebirth-vercel-url.vercel.app',
  },
  {
    title: 'arcShop - E-Commerce Web Application',
    description: 'Fully responsive e-commerce app with product filtering, cart management, and performance optimization using useMemo and useCallback. Built with strict TypeScript typing and Next.js App Router architecture.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Context API', 'Vercel'],
    github: 'https://github.com/yourusername/arcshop',
    demo: 'https://your-arcshop-vercel-url.vercel.app',
  },
]

export default function FeaturedProjects() {
  return (
    <section className="py-24 border-t border-accent/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="font-mono text-xs text-accent/60 tracking-widest mb-4">02 / PROJECTS</div>
            <h2 className="font-display text-4xl md:text-5xl text-paper">Selected Work</h2>
          </div>
          <Link href="/projects" className="font-mono text-xs text-paper/40 hover:text-accent transition-colors hidden md:block">
            View All →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featured.map((project, i) => (
            <div key={project.title} className="card-hover bg-dim/50 p-6 rounded-sm group">
              <div className="font-mono text-xs text-accent/30 mb-4">
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="font-display text-xl text-paper mb-3 group-hover:text-accent transition-colors">
                {project.title}
              </h3>
              <p className="font-body text-sm text-paper/40 leading-relaxed mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.tags.map(tag => (
                  <span key={tag} className="tag text-[10px]">{tag}</span>
                ))}
              </div>
              <div className="flex gap-4">
                <a href={project.github} target="_blank" rel="noreferrer"
                  className="font-mono text-xs text-paper/40 hover:text-accent transition-colors">
                  GitHub ↗
                </a>
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noreferrer"
                    className="font-mono text-xs text-paper/40 hover:text-accent transition-colors">
                    Live Demo ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link href="/projects" className="font-mono text-xs text-accent">
            View All Projects →
          </Link>
        </div>
      </div>
    </section>
  )
}
