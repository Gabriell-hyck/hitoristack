mkdir -p components
cat > components/Navbar.tsx << 'EOF'
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from './ui/button'
import ThemeToggle from './ThemeToggle'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  const routes = [
    { href: '/', label: 'Home' },
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/blog', label: 'Blog' },
    { href: '/admin', label: 'Admin' },
  ]

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="text-xl font-bold text-pink-500">
          PinkyVerse
        </Link>

        <div className="hidden md:flex md:items-center md:gap-6">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className={cn(
                'text-sm font-medium transition-colors hover:text-pink-500',
                pathname === route.href 
                  ? 'text-pink-500' 
                  : 'text-muted-foreground'
              )}
            >
              {route.label}
            </Link>
          ))}
          <ThemeToggle />
          <Button className="bg-pink-500 hover:bg-pink-600 text-white">
            Sign In
          </Button>
        </div>

        <button 
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isOpen && (
        <div className="container pb-4 md:hidden">
          <div className="flex flex-col space-y-3">
            {routes.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-pink-500',
                  pathname === route.href 
                    ? 'text-pink-500' 
                    : 'text-muted-foreground'
                )}
              >
                {route.label}
              </Link>
            ))}
            <div className="flex items-center gap-4 pt-2">
              <ThemeToggle />
              <Button className="w-full bg-pink-500 hover:bg-pink-600 text-white">
                Sign In
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
EOF