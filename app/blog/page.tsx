import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Calendar, Clock, Heart } from 'lucide-react'

const posts = [
  {
    id: 1,
    title: "Getting Started with Next.js 14",
    excerpt: "Learn the new features and how to build blazing fast apps with the App Router.",
    date: "June 15, 2026",
    readTime: "5 min read",
    likes: 42,
    slug: "getting-started-nextjs-14"
  },
  {
    id: 2,
    title: "Mastering Tailwind CSS",
    excerpt: "Advanced techniques and best practices for building beautiful UIs.",
    date: "June 12, 2026",
    readTime: "7 min read",
    likes: 38,
    slug: "mastering-tailwind-css"
  },
  {
    id: 3,
    title: "Building Interactive UIs with Framer Motion",
    excerpt: "Create smooth animations and delightful user experiences.",
    date: "June 10, 2026",
    readTime: "6 min read",
    likes: 51,
    slug: "framer-motion-interactive-ui"
  },
]

export default function BlogPage() {
  return (
    <div className="container px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Blog</h1>
        <p className="text-muted-foreground">Stories, tutorials, and vibes</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Card key={post.id} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <CardHeader>
              <CardTitle className="text-xl group-hover:text-pink-500 transition-colors">
                <Link href={`/blog/${post.slug}`}>
                  {post.title}
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{post.excerpt}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> {post.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {post.readTime}
                </span>
                <span className="flex items-center gap-1 text-pink-500">
                  <Heart className="h-3 w-3 fill-pink-500" /> {post.likes}
                </span>
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild variant="ghost" className="w-full text-pink-500 hover:text-pink-600 hover:bg-pink-50 dark:hover:bg-pink-900/20">
                <Link href={`/blog/${post.slug}`}>Read More →</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}