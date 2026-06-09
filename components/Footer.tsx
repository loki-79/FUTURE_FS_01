import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-accent/10 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-paper/30">
          © {new Date().getFullYear()} Thota. Built with Next.js + Prisma.
        </p>
        <div className="flex items-center gap-6">
          <a href="https://github.com" target="_blank" rel="noreferrer"
            className="font-mono text-xs text-paper/40 hover:text-accent transition-colors">
            GitHub
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer"
            className="font-mono text-xs text-paper/40 hover:text-accent transition-colors">
            LinkedIn
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer"
            className="font-mono text-xs text-paper/40 hover:text-accent transition-colors">
            Twitter
          </a>
        </div>
      </div>
    </footer>
  )
}
