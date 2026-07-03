import { notFound } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Heart, Calendar, Clock } from 'lucide-react'
import Link from 'next/link'

const posts = {
  'getting-started-nextjs-14': {
    title: "Getting Started with Next.js 14",
    content: `
      Next.js 14 is absolutely game-changing. The App Router makes routing
      intuitive, Server Components boost performance, and the new features
      just hit different.

      With Turbopack, your dev server runs faster than ever. No more waiting
      around for builds. Just pure speed.

      The new metadata API is chef's kiss. You can manage SEO and social
      cards effortlessly. It's like Next.js read our minds.
    `,
    date: "June 15, 2026",
    readTime: "5 min read",
    likes: 42
  },
  'mastering-tailwind-css': {
    title: "Mastering Tailwind CSS",
    content: `
      Tailwind CSS changed the game. No more writing custom CSS for every
      component. Just utility classes that make sense.

      The new features in v4 are insane. Container queries, dynamic utilities,
      and the CSS engine is faster than ever.

      Pro tip: use the @apply directive sparingly. Keep your components
      clean and maintainable. Trust the process.
    `,
    date: "June 12, 2026",
    readTime: "7 min read",
    likes: 38
  },
  'framer-motion-interactive-ui': {
    title: "Building Interactive UIs with Framer Motion",
    content: `
      Framer Motion is THE library for animations in React. It's smooth,
      it's powerful, and it makes your UI feel alive.

      The drag gestures, spring animations, and layout transitions are
      just next level. Your users will be obsessed with the experience.

      Start with simple hover effects and scale up to complex page
      transitions. The API is so clean you'll wonder why you ever used
      CSS transitions.
    `,
    date: "June 10, 2026",
    readTime: "6 min read",
    likes: 51
  }
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = posts[params.slug as keyof typeof posts]
  
  if (!post) {
    notFound()
  }

  return (
    <div className="container px-4 py-8 max-w-3xl">
      <Button asChild variant="ghost" className="mb-6 text-pink-500 hover:text-pink-600">
        <Link href="/blog">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Blog
        </Link>
      </Button>

      <Card>
        <CardHeader>
          <div className="mb-2 flex flex-wrap gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" /> {post.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" /> {post.readTime}
            </span>
          </div>
          <CardTitle className="text-3xl">{post.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="whitespace-pre-wrap text-muted-foreground leading-relaxed">
            {post.content}
          </div>
          
          <div className="mt-8 flex items-center gap-4 pt-6 border-t">
            <Button variant="outline" className="gap-2 text-pink-500 border-pink-200 hover:bg-pink-50 dark:hover:bg-pink-900/20">
              <Heart className="h-4 w-4 fill-pink-500" /> Like ({post.likes})
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}