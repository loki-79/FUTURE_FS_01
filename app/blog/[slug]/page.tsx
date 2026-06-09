import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

// Static content (replace with Prisma query in production)
const getPost = (slug: string) => ({
  title: 'Fine-tuning LLMs on domain-specific data: lessons learned',
  slug,
  publishedAt: 'November 12, 2024',
  tags: ['LLM', 'Fine-tuning', 'NLP'],
  content: `
After fine-tuning over a dozen large language models on specialized corpora — from legal documents to biomedical literature to financial filings — I've accumulated a set of lessons that I wish someone had handed me at the start.

## Start with the data, not the model

The biggest mistake I see is teams rushing to pick a base model before deeply understanding their dataset. Before you write a single training loop, spend serious time on data auditing. Quality matters far more than quantity. A thousand clean, domain-relevant examples will outperform ten thousand noisy ones.

## LoRA is almost always the right call

Unless you have a compelling reason to do full fine-tuning, Low-Rank Adaptation (LoRA) should be your default. You'll train on a fraction of the parameters, fit on a single GPU, and in my experience, the quality difference is marginal for most downstream tasks.

## Evaluation is harder than training

Getting a model to produce coherent domain-specific text is the easy part. Knowing whether it's actually correct is the hard part. Invest heavily in your eval pipeline before you start training runs. Define specific, measurable benchmarks tied to your actual use case.

## Watch for catastrophic forgetting

When you fine-tune aggressively on a narrow domain, models can lose general reasoning abilities. Use a diverse validation set — not just domain-specific examples — to catch regressions early.

## The learning rate matters more than you think

I've seen runs completely fail because of a learning rate that was one order of magnitude too high. Start conservative (1e-5 or lower for full fine-tuning, slightly higher for LoRA), and use a cosine schedule with warmup.

These lessons didn't come cheaply — they came from wasted GPU hours and frustrated stakeholders. Hopefully they save you some of both.
  `.trim(),
})

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug)

  // Simple markdown-like rendering
  const renderContent = (content: string) => {
    return content.split('\n\n').map((block, i) => {
      if (block.startsWith('## ')) {
        return (
          <h2 key={i} className="font-display text-2xl text-paper mt-10 mb-4">
            {block.replace('## ', '')}
          </h2>
        )
      }
      return (
        <p key={i} className="font-body text-paper/60 leading-relaxed">
          {block}
        </p>
      )
    })
  }

  return (
    <main className="min-h-screen grid-bg">
      <Navbar />
      <div className="max-w-2xl mx-auto px-6 pt-32 pb-16">
        {/* Back */}
        <Link href="/blog" className="font-mono text-xs text-paper/30 hover:text-accent transition-colors mb-10 block">
          ← Back to Blog
        </Link>

        {/* Header */}
        <div className="mb-10">
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map(tag => (
              <span key={tag} className="tag text-[10px]">{tag}</span>
            ))}
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-paper leading-tight mb-4">
            {post.title}
          </h1>
          <div className="font-mono text-xs text-paper/30">{post.publishedAt}</div>
        </div>

        <div className="accent-line mb-10" />

        {/* Content */}
        <article className="space-y-6">
          {renderContent(post.content)}
        </article>

        <div className="accent-line mt-16 mb-10" />

        {/* Back link */}
        <Link href="/blog" className="font-mono text-xs text-accent hover:text-accent/70 transition-colors">
          ← More Articles
        </Link>
      </div>
      <Footer />
    </main>
  )
}
