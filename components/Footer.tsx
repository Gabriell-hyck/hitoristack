cat > components/Footer.tsx << 'EOF'
import Link from 'next/link'
import { Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container flex flex-col items-center justify-between gap-4 py-6 md:flex-row">
        <p className="text-sm text-muted-foreground">
          Built with <Heart className="inline h-4 w-4 text-pink-500" /> using Next.js
        </p>
        <div className="flex gap-4 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-pink-500">Home</Link>
          <Link href="/dashboard" className="hover:text-pink-500">Dashboard</Link>
          <Link href="/blog" className="hover:text-pink-500">Blog</Link>
          <Link href="/admin" className="hover:text-pink-500">Admin</Link>
        </div>
      </div>
    </footer>
  )
}
EOF