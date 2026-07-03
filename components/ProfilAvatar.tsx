cat > components/ProfileAvatar.tsx << 'EOF'
'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Camera, Sparkles } from 'lucide-react'

interface ProfileAvatarProps {
  name: string
  username: string
  avatarUrl: string
  bio: string | null
}

export function ProfileAvatar({ name, username, avatarUrl, bio }: ProfileAvatarProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isClicked, setIsClicked] = useState(false)

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        className="relative cursor-pointer group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => setIsClicked(!isClicked)}
      >
        <div className={cn(
          'relative h-32 w-32 rounded-full border-4 border-pink-200 transition-all duration-500 ease-in-out',
          isHovered && 'scale-110 border-pink-400',
          isClicked && 'rotate-12 scale-110'
        )}>
          <Image
            src={avatarUrl}
            alt={name}
            fill
            className="rounded-full object-cover"
          />
          
          <div className={cn(
            'absolute inset-0 rounded-full bg-pink-500/20 transition-opacity duration-300 flex items-center justify-center',
            isHovered ? 'opacity-100' : 'opacity-0'
          )}>
            <Camera className="h-8 w-8 text-white drop-shadow-lg" />
          </div>

          {isClicked && (
            <div className="absolute -inset-4">
              <Sparkles className="absolute -top-2 -right-2 h-6 w-6 animate-spin text-pink-500" />
              <Sparkles className="absolute -bottom-2 -left-2 h-6 w-6 animate-spin text-pink-400" />
              <Sparkles className="absolute top-1/2 -left-4 h-4 w-4 animate-pulse text-pink-300" />
            </div>
          )}
        </div>

        <div className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-white bg-green-400 dark:border-slate-900" />
      </div>

      <div className="text-center">
        <h2 className="text-xl font-semibold">{name}</h2>
        <p className="text-sm text-muted-foreground">@{username}</p>
        {bio && <p className="mt-1 text-sm text-muted-foreground">{bio}</p>}
        <p className="mt-1 text-xs text-pink-500">
          {isClicked ? 'Sparkle mode activated!' : 'Click me for magic'}
        </p>
      </div>
    </div>
  )
}

function cn(...classes: (string | undefined | boolean)[]) {
  return classes.filter(Boolean).join(' ')
}
EOF