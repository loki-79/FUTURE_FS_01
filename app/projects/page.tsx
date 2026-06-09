import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

// Static fallback projects (replace with DB fetch when deployed)
const allProjects = [
  {
    id: '1',
    title: 'MedBook - Doctor Appointment Booking App',
    description: 'Healthcare SaaS app with a 3-step booking flow — doctor selection, scheduling, and patient registration. Built with Context API and useReducer for global state management and a reusable custom validation hook.',
    tags: ['React', 'Context API', 'Custom Hooks', 'CSS Grid', 'Vercel'],
    githubUrl: 'https://github.com/yourusername/medbook',
    demoUrl: 'https://your-medbook-vercel-url.vercel.app',
    featured: true,
  },
  {
    id: '2',
    title: 'SafeBirth - Maternal Health Emergency Detection',
    description: 'Bilingual maternal healthcare platform (English & Telugu) with a clinical decision engine using 14 WHO/FOGSI-aligned rules. Classifies pregnancy symptoms into Emergency, Monitor, or Normal in under 5ms with one-tap emergency calling.',
    tags: ['Next.js 14', 'TypeScript', 'Prisma ORM', 'Tailwind CSS', 'Neon'],
    githubUrl: 'https://github.com/yourusername/safebirth',
    demoUrl: 'https://your-safebirth-vercel-url.vercel.app',
    featured: true,
  },
  {
    id: '3',
    title: 'arcShop - E-Commerce Web Application',
    description: 'Fully responsive e-commerce app with product filtering, cart management, and performance optimization using useMemo and useCallback. Built with strict TypeScript typing and Next.js App Router architecture.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Context API', 'Vercel'],
    githubUrl: 'https://github.com/yourusername/arcshop',
    demoUrl: 'https://your-arcshop-vercel-url.vercel.app',
    featured: false,
  },
]

export default function ProjectsPage() {
  const featured = allProjects.filter(p => p.featured)
  const others = allProjects.filter(p => !p.featured)

  return (
    <main className="min-h-screen grid-bg">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 pt-32 pb-16">
        {/* Header */}
        <div className="mb-16">
          <div className="font-mono text-xs text-accent/60 tracking-widest mb-4">PROJECTS</div>
          <h1 className="font-display text-5xl md:text-6xl text-paper">All Projects</h1>
          <p className="font-body text-paper/40 mt-4 max-w-xl">
            A collection of ML systems, research implementations, and engineering tools I've built.
          </p>
        </div>

        {/* Featured */}
        <div className="mb-16">
          <div className="font-mono text-xs text-paper/30 tracking-widest mb-6">FEATURED</div>
          <div className="grid md:grid-cols-3 gap-6">
            {featured.map((project, i) => (
              <div key={project.id} className="card-hover bg-dim/50 p-6 rounded-sm group">
                <div className="font-mono text-xs text-accent/30 mb-4">{String(i + 1).padStart(2, '0')}</div>
                <h3 className="font-display text-xl text-paper mb-3 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="font-body text-sm text-paper/40 leading-relaxed mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="tag text-[10px]">{tag}</span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a href={project.githubUrl} target="_blank" rel="noreferrer"
                    className="font-mono text-xs text-paper/40 hover:text-accent transition-colors">GitHub ↗</a>
                  {project.demoUrl && (
                    <a href={project.demoUrl} target="_blank" rel="noreferrer"
                      className="font-mono text-xs text-paper/40 hover:text-accent transition-colors">Demo ↗</a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Others */}
        <div>
          <div className="font-mono text-xs text-paper/30 tracking-widest mb-6">MORE PROJECTS</div>
          <div className="space-y-3">
            {others.map(project => (
              <div key={project.id} className="card-hover bg-dim/30 p-5 rounded-sm flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex-1">
                  <h3 className="font-display text-lg text-paper mb-1">{project.title}</h3>
                  <p className="font-body text-sm text-paper/40">{project.description}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 md:max-w-xs">
                  {project.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="tag text-[10px]">{tag}</span>
                  ))}
                </div>
                <div className="flex gap-4 shrink-0">
                  <a href={project.githubUrl} target="_blank" rel="noreferrer"
                    className="font-mono text-xs text-paper/40 hover:text-accent transition-colors">GitHub ↗</a>
                  {project.demoUrl && (
                    <a href={project.demoUrl} target="_blank" rel="noreferrer"
                      className="font-mono text-xs text-paper/40 hover:text-accent transition-colors">Demo ↗</a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
