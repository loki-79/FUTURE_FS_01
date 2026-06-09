import { NextRequest, NextResponse } from 'next/server'
// import { prisma } from '@/lib/prisma'  // Uncomment when DB is connected

// Static data for development (replace with Prisma queries)
const mockProjects = [
  {
    id: '1',
    title: 'Neural Style Transfer Pipeline',
    description: 'Production-grade style transfer system using VGG-19.',
    tags: ['PyTorch', 'AWS Lambda', 'Computer Vision'],
    githubUrl: 'https://github.com',
    demoUrl: 'https://demo.example.com',
    featured: true,
    createdAt: new Date('2024-11-01'),
  },
  {
    id: '2',
    title: 'LLM-powered Code Reviewer',
    description: 'Automated PR review tool using fine-tuned CodeLlama.',
    tags: ['LangChain', 'CodeLlama', 'FastAPI'],
    githubUrl: 'https://github.com',
    demoUrl: null,
    featured: true,
    createdAt: new Date('2024-09-15'),
  },
]

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const featured = searchParams.get('featured')

    // With Prisma (uncomment when DB connected):
    // const projects = await prisma.project.findMany({
    //   where: featured ? { featured: featured === 'true' } : undefined,
    //   orderBy: { createdAt: 'desc' },
    // })

    const projects = featured
      ? mockProjects.filter(p => p.featured === (featured === 'true'))
      : mockProjects

    return NextResponse.json({ projects })
  } catch (error) {
    console.error('Projects API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    // Add authentication check here in production
    const body = await req.json()
    const { title, description, tags, githubUrl, demoUrl, featured } = body

    if (!title || !description) {
      return NextResponse.json(
        { error: 'Title and description are required' },
        { status: 400 }
      )
    }

    // With Prisma (uncomment when DB connected):
    // const project = await prisma.project.create({
    //   data: { title, description, tags: tags || [], githubUrl, demoUrl, featured: featured || false }
    // })

    console.log('New project:', { title, description })
    return NextResponse.json({ success: true }, { status: 201 })
  } catch (error) {
    console.error('Projects POST error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
