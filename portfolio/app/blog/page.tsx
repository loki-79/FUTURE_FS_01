import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { format } from 'date-fns'

// Static posts (replace with Prisma query when deployed)
const posts = [
  {
    id: '1',
    title: 'Fine-tuning LLMs on domain-specific data: lessons learned',
    slug: 'fine-tuning-llms-domain-data',
    excerpt: 'After fine-tuning over a dozen models on specialized corpora, here are the patterns that actually move the needle — and the common mistakes that waste GPU hours.',
    tags: ['LLM', 'Fine-tuning', 'NLP'],
    publishedAt: new Date('2024-11-12'),
  },
  {
    id: '2',
    title: 'Building a streaming ML pipeline with Kafka and PySpark',
    slug: 'streaming-ml-kafka-pyspark',
    excerpt: 'A practical guide to real-time feature engineering and model inference at scale — with actual production numbers.',
    tags: ['MLOps', 'Kafka', 'PySpark'],
    publishedAt: new Date('2024-09-28'),
  },
  {
    id: '3',
    title: 'Why your ML model works in notebooks but fails in production',
    slug: 'ml-notebooks-vs-production',
    excerpt: 'The five most common gaps between experimental ML code and production-ready systems — and how to bridge them.',
    tags: ['MLOps', 'Engineering', 'Best Practices'],
    publishedAt: new Date('2024-08-05'),
  },
  {
    id: '4',
    title: 'Explainability in computer vision: beyond saliency maps',
    slug: 'cv-explainability-beyond-saliency',
    excerpt: "SHAP, LIME, and Grad-CAM are a start. Here's how to build truly interpretable vision systems for regulated industries.",
    tags: ['Computer Vision', 'Explainability', 'XAI'],
    publishedAt: new Date('2024-06-20'),
  },
]

export default function BlogPage() {
  return (
    <main className="min-h-screen grid-bg">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 pt-32 pb-16">
        {/* Header */}
        <div className="mb-16">
          <div className="font-mono text-xs text-accent/60 tracking-widest mb-4">BLOG</div>
          <h1 className="font-display text-5xl md:text-6xl text-paper">Writing</h1>
          <p className="font-body text-paper/40 mt-4 max-w-xl">
            Thoughts on ML engineering, production systems, and data science craft.
          </p>
        </div>

        {/* Posts */}
        <div className="space-y-6">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="block card-hover bg-dim/30 p-8 rounded-sm group"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div className="flex-1">
                  <h2 className="font-display text-2xl text-paper mb-3 group-hover:text-accent transition-colors">
                    {post.title}
                  </h2>
                  <p className="font-body text-paper/40 text-sm leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map(tag => (
                      <span key={tag} className="tag text-[10px]">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="font-mono text-xs text-paper/30 shrink-0 md:text-right">
                  {format(post.publishedAt, 'MMM dd, yyyy')}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  )
}
