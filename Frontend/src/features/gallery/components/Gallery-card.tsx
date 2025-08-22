"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Edit3, Trash2, Crop } from "lucide-react"
import { CLOUDINARY_BASE_URL } from "@/types/config/config"
import type { IImage } from "@/types/config/image"
import { ConfirmDialog } from "./ConfirmationModal"
import { useState } from "react"



interface GalleryCardProps {
  image: IImage
  index: number
  draggedIndex: number | null
  dragOverIndex: number | null
  onDragStart: (e: React.DragEvent, index: number) => void
  onDragOver: (e: React.DragEvent, index: number) => void
  onDrop: (e: React.DragEvent, index: number) => void
  onDragEnd: () => void
  onEdit: (image: IImage) => void
  onCrop: (image: IImage) => void
  onDelete: (id: string) => void
  getImageHeight: (index: number) => number
}

export function GalleryCard({
  image,
  index,
  draggedIndex,
  dragOverIndex,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  onEdit,
  onCrop,
  onDelete,
  getImageHeight,
}: GalleryCardProps) {


  const [confirmOpen, setConfirmOpen] = useState(false)

  const handleDelete = () => {
    onDelete(image._id!)
    setConfirmOpen(false) 
  }

  return (
    <>
    <div
      className={`gallery-card break-inside-avoid mb-6 group cursor-move transition-all duration-500 hover:scale-[1.02] ${
        draggedIndex === index ? "opacity-50 scale-95 rotate-2" : ""
      } ${dragOverIndex === index ? "scale-105 -rotate-1" : ""}`}
      draggable
      onDragStart={(e) => onDragStart(e, index)}
      onDragOver={(e) => onDragOver(e, index)}
      onDrop={(e) => onDrop(e, index)}
      onDragEnd={onDragEnd}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
        <div className="relative">
          <img
            src={CLOUDINARY_BASE_URL + image.image || "/placeholder.svg"}
            alt={image.title}
            className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
            style={{ height: `${getImageHeight(index)}px`, objectFit: "cover" }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
            <div className="flex gap-3">
              <Button
                size="sm"
                className="h-10 w-10 p-0 bg-white/95 hover:bg-white text-gray-700 hover:text-gray-900 rounded-full shadow-lg backdrop-blur-sm"
                onClick={() => onCrop(image)}
              >
                <Crop className="h-4 w-4" />
              </Button>

              <Button
                size="sm"
                className="h-10 w-10 p-0 bg-white/95 hover:bg-white text-gray-700 hover:text-gray-900 rounded-full shadow-lg backdrop-blur-sm"
                onClick={() => onEdit(image)}
              >
                <Edit3 className="h-4 w-4" />
              </Button>

              <Button
                size="sm"
                className="h-10 w-10 p-0 bg-red-500/95 hover:bg-red-600 text-white rounded-full shadow-lg backdrop-blur-sm"
                onClick={() => setConfirmOpen(true)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
            <h3 className="text-white font-semibold text-base truncate drop-shadow-lg">{image.title}</h3>
          </div>
        </div>
      </div>
    </div>

    <ConfirmDialog
      open={confirmOpen}
      title="Delete Image?"
      description="Are you sure you want to delete this image? This action cannot be undone."
      confirmText="Delete"
      cancelText="Cancel"
      onConfirm={handleDelete}
      onCancel={() => setConfirmOpen(false)}
    />
  </>
  )
}
