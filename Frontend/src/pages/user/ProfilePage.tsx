"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { useGetUserProfileMutation } from "@/features/auth/hooks/UserCustomHook"
import { useEffect, useState, useRef } from "react"
import { Key, ChevronDown, ChevronUp, User, Mail, Phone, Shield, Settings, Star } from "lucide-react"
import { PasswordResetForm } from "@/features/auth/components/ResetPassword"

interface IUser {
  name?: string
  email?: string
  phone?: string
}

export default function UserProfilePage() {
  const [user, setUser] = useState<IUser>({})
  const [showPasswordForm, setShowPasswordForm] = useState(false)
  const passwordFormRef = useRef<HTMLDivElement>(null)
  const getUserProfile = useGetUserProfileMutation()

  const userInitial = user ? user?.name?.charAt(0).toUpperCase() : ""

  useEffect(() => {
    getUserProfile.mutate(undefined, {
      onSuccess: (data) => {
        console.log(data)
        setUser(data.user)
      },
      onError: (error) => {
        console.error("Failed to fetch user profile", error)
      },
    })
  }, [])

  const handleChangePasswordClick = () => {
    setShowPasswordForm(!showPasswordForm)

    if (!showPasswordForm) {
      // Scroll to password form after it renders
      setTimeout(() => {
        passwordFormRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }, 100)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 p-6 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 text-blue-100 opacity-30">
          <Shield className="w-16 h-16 animate-pulse" />
        </div>
        <div className="absolute top-40 right-20 text-indigo-100 opacity-20">
          <Settings className="w-20 h-20 animate-spin" style={{ animationDuration: "20s" }} />
        </div>
        <div className="absolute bottom-40 left-20 text-blue-100 opacity-25">
          <Star className="w-12 h-12 animate-bounce" style={{ animationDelay: "1s" }} />
        </div>
        <div className="absolute bottom-20 right-10 text-indigo-100 opacity-30">
          <User className="w-14 h-14 animate-pulse" style={{ animationDelay: "2s" }} />
        </div>
        <div className="absolute top-60 left-1/2 text-blue-100 opacity-20">
          <Mail className="w-10 h-10 animate-bounce" style={{ animationDelay: "0.5s" }} />
        </div>
        <div className="absolute top-80 right-1/3 text-indigo-100 opacity-25">
          <Phone className="w-8 h-8 animate-pulse" style={{ animationDelay: "1.5s" }} />
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full opacity-5">
          <div className="absolute top-10 left-10 w-32 h-32 border-2 border-blue-300 rounded-full"></div>
          <div className="absolute top-32 right-16 w-24 h-24 border border-indigo-300 rounded-lg rotate-45"></div>
          <div className="absolute bottom-20 left-1/4 w-20 h-20 border-2 border-blue-300 rounded-full"></div>
          <div className="absolute bottom-40 right-1/4 w-16 h-16 border border-indigo-300 rounded-lg rotate-12"></div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto space-y-6 relative z-10">
        <Card className="w-full bg-white/95 backdrop-blur-sm border-gray-200 shadow-2xl rounded-2xl overflow-hidden">
          <CardHeader className="flex flex-col items-center gap-6 p-8 bg-gradient-to-br from-blue-50 to-indigo-50 relative">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-4 right-4 text-blue-300">
                <Shield className="w-8 h-8" />
              </div>
              <div className="absolute bottom-4 left-4 text-indigo-300">
                <Star className="w-6 h-6" />
              </div>
            </div>
            <Avatar className="h-32 w-32 border-4 border-blue-500 shadow-2xl relative z-10">
              <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-6xl font-bold">
                {userInitial}
              </AvatarFallback>
            </Avatar>
            <CardTitle className="text-4xl font-bold text-center text-gray-800 relative z-10">{user?.name}</CardTitle>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <div className="grid grid-cols-1 gap-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-gray-600 text-sm font-medium flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-500" />
                  Email Address
                </Label>
                <p
                  id="email"
                  className="text-xl font-semibold text-gray-800 bg-gradient-to-r from-gray-50 to-blue-50 p-3 rounded-lg border border-gray-100"
                >
                  {user?.email}
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-gray-600 text-sm font-medium flex items-center gap-2">
                  <Phone className="w-4 h-4 text-blue-500" />
                  Phone Number
                </Label>
                <p
                  id="phone"
                  className="text-xl font-semibold text-gray-800 bg-gradient-to-r from-gray-50 to-indigo-50 p-3 rounded-lg border border-gray-100"
                >
                  {user?.phone}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <Button
                onClick={handleChangePasswordClick}
                className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                <Key className="w-5 h-5 mr-3 relative z-10" />
                <span className="relative z-10">Change Password</span>
                {showPasswordForm ? (
                  <ChevronUp className="w-5 h-5 ml-3 relative z-10" />
                ) : (
                  <ChevronDown className="w-5 h-5 ml-3 relative z-10" />
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {showPasswordForm && (
          <div ref={passwordFormRef} className="transition-all duration-300 ease-in-out">
            <PasswordResetForm />
          </div>
        )}
      </div>
    </div>
  )
}
