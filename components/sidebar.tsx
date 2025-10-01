'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LogOut, User } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { signOut } from 'next-auth/react'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Categories', href: '/categories' },
  { name: 'Tasks', href: '/tasks' },
]

interface SidebarProps {
  userName?: string
  userEmail?: string
}

export function Sidebar({ userName, userEmail }: SidebarProps) {
  const pathname = usePathname()

  const handleLogout = async () => {
    await signOut({ callbackUrl: '/login' })
  }

  return (
    <div className="flex h-full w-64 flex-col border-r border-gray-200 bg-gradient-to-b from-gray-700 to-gray-800 shadow-lg">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-white">Todo App</h1>
        <p className="text-gray-300 text-sm mt-1">Organize your tasks</p>
      </div>

      {/* User Info */}
      {userName && (
        <div className="px-3 pb-3">
          <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <div className="bg-white/20 rounded-full p-2">
                <User className="h-4 w-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{userName}</p>
                <p className="text-xs text-gray-300 truncate">{userEmail}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <nav className="flex-1 space-y-1 px-3">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'block rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-white/15 text-white shadow-sm backdrop-blur-sm'
                  : 'text-gray-300 hover:bg-white/10 hover:text-white'
              )}
            >
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 space-y-3 border-t border-gray-600/30">
        <Button
          onClick={handleLogout}
          variant="ghost"
          className="w-full justify-start gap-2 text-gray-300 hover:text-white hover:bg-white/10"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
        <p className="text-xs text-gray-400 text-center">
          Made with Next.js
        </p>
      </div>
    </div>
  )
}