import { NextRequest, NextResponse } from 'next/server'
// import { prisma } from '@/lib/prisma'  // Uncomment when DB is connected

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, subject, message } = body

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    // Save to database (uncomment when Prisma is connected)
    // const contact = await prisma.contact.create({
    //   data: { name, email, subject, message }
    // })

    // Optionally send email notification (uncomment and configure nodemailer)
    // const transporter = nodemailer.createTransport({
    //   host: process.env.SMTP_HOST,
    //   port: 587,
    //   auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
    // })
    // await transporter.sendMail({
    //   from: process.env.SMTP_USER,
    //   to: 'alex@example.com',
    //   subject: `Portfolio Contact: ${subject}`,
    //   text: `From: ${name} <${email}>\n\n${message}`
    // })

    console.log('Contact form submission:', { name, email, subject, message })

    return NextResponse.json({ success: true }, { status: 201 })
  } catch (error) {
    console.error('Contact API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET() {
  // Protected endpoint — add auth middleware in production
  // const contacts = await prisma.contact.findMany({ orderBy: { createdAt: 'desc' } })
  return NextResponse.json({ message: 'Admin endpoint — add auth to access contacts' })
}
