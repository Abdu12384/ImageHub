"use client"

import { Camera, Heart, Star, Zap, ImageIcon } from "lucide-react"

export function BackgroundAnimations() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      <div className="absolute top-20 left-10 text-gray-300 animate-float">
        <Camera className="h-6 w-6" />
      </div>
      <div className="absolute top-40 right-20 text-pink-300 animate-float-delayed">
        <Heart className="h-5 w-5" />
      </div>
      <div className="absolute top-60 left-1/4 text-yellow-300 animate-float">
        <Star className="h-4 w-4" />
      </div>
      <div className="absolute bottom-40 right-10 text-blue-300 animate-float-delayed">
        <Zap className="h-6 w-6" />
      </div>
      <div className="absolute bottom-60 left-16 text-purple-300 animate-float">
        <ImageIcon className="h-5 w-5" />
      </div>
      <div className="absolute top-1/3 right-1/3 text-green-300 animate-float-delayed">
        <Camera className="h-4 w-4" />
      </div>
      <div className="absolute bottom-1/3 left-1/3 text-red-300 animate-float">
        <Heart className="h-6 w-6" />
      </div>
      <div className="absolute top-1/4 left-1/2 text-indigo-300 animate-float">
        <Star className="h-3 w-3" />
      </div>
      <div className="absolute top-3/4 right-1/4 text-orange-300 animate-float-delayed">
        <Zap className="h-5 w-5" />
      </div>
      <div className="absolute top-1/2 left-20 text-teal-300 animate-float">
        <ImageIcon className="h-4 w-4" />
      </div>
      <div className="absolute bottom-20 right-1/3 text-cyan-300 animate-float-delayed">
        <Camera className="h-7 w-7" />
      </div>
      <div className="absolute top-80 right-40 text-rose-300 animate-float">
        <Heart className="h-4 w-4" />
      </div>
    </div>
  )
}
