import { NextRequest, NextResponse } from 'next/server'
// import { prisma } from '@/lib/prisma'  // Uncomment when DB is connected

const mockPosts = [
  {
    id: '1',
    title: 'Fine-tuning LLMs on domain-specific data: lessons learned',
    slug: 'fine-tuning-llms-domain-data',
    excerpt: 'After fine-tuning over a dozen models on specialized corpora, here are the patterns that actually move the needle.',
    tags: ['LLM', 'Fine-tuning', 'NLP'],
    published: true,
    publishedAt: new Date('2024-11-12'),
  },
  {
    id: '2',
    title: 'Building a streaming ML pipeline with Kafka and PySpark',
    slug: 'streaming-ml-kafka-pyspark',
    excerpt: 'A practical guide to real-time feature engineering and model inference at scale.',
    tags: ['MLOps', 'Kafka', 'PySpark'],
    published: true,
    publishedAt: new Date('2024-09-28'),
  },
]

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const tag = searchParams.get('tag')

    // With Prisma (uncomment when DB connected):
    // const posts = await prisma.blog.findMany({
    //   where: {
    //     published: true,
    //     ...(tag ? { tags: { has: tag } } : {}),
    //   },
    //   orderBy: { publishedAt: 'desc' },
    //   select: { id: true, title: true, slug: true, excerpt: true, tags: true, publishedAt: true }
    // })

    const posts = tag
      ? mockPosts.filter(p => p.tags.includes(tag))
      : mockPosts

    return NextResponse.json({ posts })
  } catch (error) {
    console.error('Blog API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    // Add authentication check here in production
    const body = await req.json()
    const { title, slug, excerpt, content, tags, published } = body

    if (!title || !slug || !content) {
      return NextResponse.json(
        { error: 'Title, slug, and content are required' },
        { status: 400 }
      )
    }

    // With Prisma (uncomment when DB connected):
    // const post = await prisma.blog.create({
    //   data: {
    //     title, slug, excerpt: excerpt || '', content, tags: tags || [],
    //     published: published || false,
    //     publishedAt: published ? new Date() : null,
    //   }
    // })

    console.log('New blog post:', { title, slug })
    return NextResponse.json({ success: true }, { status: 201 })
  } catch (error) {
    console.error('Blog POST error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
