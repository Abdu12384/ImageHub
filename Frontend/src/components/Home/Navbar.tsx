"use client"

import { Menu, LogOut } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '@/store/store'
import { useLogoutMutation } from '@/features/auth/hooks/UserCustomHook'
import { logout } from '@/store/slice/userSliece'

interface NavbarProps {
  onSidebarToggle: () => void
}

export function Navbar({ onSidebarToggle }: NavbarProps) {
  const user = useSelector((state:RootState) => state.user.user)
  const userInitial = user?.name.charAt(0).toUpperCase()
  const logoutMutation = useLogoutMutation()
  const dispatch = useDispatch()

  const handleLogout = () => {
     logoutMutation.mutate(
      undefined,
      {
        onSuccess: () => {
          setTimeout(() => {
            dispatch(logout())
          }, 1000)
        },
        onError: (error) => {
          console.error('Logout failed', error)
        }
      }
     )
  }

  return (
    <nav className="bg-gradient-to-r from-slate-50 via-blue-50 to-indigo-50 shadow-md border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Button
            variant="outline"
            size="icon"
            onClick={onSidebarToggle}
            className="hover:bg-blue-100 hover:text-blue-700 border-blue-200 bg-white text-blue-600 transition-all duration-200 shadow-sm"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
              <div className="w-5 h-5 bg-white rounded-md opacity-90"></div>
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent tracking-tight">
              ImageHub
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="relative h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold text-lg transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                {userInitial}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 bg-white backdrop-blur-sm border-gray-200 shadow-xl" align="end">
              <div className="px-3 py-2 border-b border-gray-100">
                <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                <p className="text-xs text-gray-500">{user?.email}</p>
              </div>
              <DropdownMenuItem
                onClick={handleLogout}
                className="text-red-600 hover:text-red-700 hover:bg-red-50 cursor-pointer"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  )
}
