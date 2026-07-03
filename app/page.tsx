import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles, Zap, Heart } from 'lucide-react'

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-20">
      <div className="max-w-4xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-pink-100 px-4 py-2 text-sm text-pink-700 dark:bg-pink-900/30 dark:text-pink-300">
          <Sparkles className="h-4 w-4" />
          Built with Next.js 14
        </div>
        
        <h1 className="mt-6 text-5xl font-bold tracking-tight sm:text-7xl">
          Welcome to{' '}
          <span className="text-pink-500 dark:text-pink-400">PinkyVerse</span>
        </h1>
        
        <p className="mt-6 text-lg text-muted-foreground sm:text-xl">
          Your super app for tracking GitHub stats, reading blogs, and vibing 
          with the pink aesthetic.
        </p>
        
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button asChild size="lg" className="bg-pink-500 hover:bg-pink-600 text-white">
            <Link href="/dashboard">
              Get Started <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/blog">Read Blog</Link>
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-xl border bg-card p-6 text-left shadow-sm">
              <div className="mb-3 inline-block rounded-lg bg-pink-100 p-2 dark:bg-pink-900/30">
                {feature.icon}
              </div>
              <h3 className="font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const features = [
  {
    icon: <Heart className="h-5 w-5 text-pink-500" />,
    title: "GitHub Stats",
    description: "Connect your GitHub and see your contribution graph, repos, and more."
  },
  {
    icon: <Zap className="h-5 w-5 text-pink-500" />,
    title: "Blog System",
    description: "Write and read blog posts with markdown support and comments."
  },
  {
    icon: <Sparkles className="h-5 w-5 text-pink-500" />,
    title: "Interactive Profile",
    description: "Customize your avatar with cool hover effects and animations."
  }
]