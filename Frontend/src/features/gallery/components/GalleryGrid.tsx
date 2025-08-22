"use client"

import type React from "react"
import { useEffect } from "react"
import { GalleryCard } from "./Gallery-card"
import type { IImage } from "@/types/config/image"

interface GalleryGridProps {
  images: IImage[]
  draggedIndex: number | null
  dragOverIndex: number | null
  onDragStart: (e: React.DragEvent, index: number) => void
  onDragOver: (e: React.DragEvent, index: number) => void
  onDrop: (e: React.DragEvent, index: number) => void
  onDragEnd: () => void
  onEdit: (image: IImage) => void
  onCrop: (image: IImage) => void
  onDelete: (id: string) => void
}

export function GalleryGrid({
  images,
  draggedIndex,
  dragOverIndex,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  onEdit,
  onCrop,
  onDelete,
}: GalleryGridProps) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in")
          }
        })
      },
      { threshold: 0.1, rootMargin: "50px" },
    )

    const imageCards = document.querySelectorAll(".gallery-card")
    imageCards.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [images])

  const getImageHeight = (index: number) => {
    const heights = [250, 300, 200, 350, 280, 320, 180, 400, 220, 360]
    return heights[index % heights.length]
  }

  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 2xl:columns-5 gap-6 space-y-6">
      {images.map((image, index) => (
        <GalleryCard
          key={image._id}
          image={image}
          index={index}
          draggedIndex={draggedIndex}
          dragOverIndex={dragOverIndex}
          onDragStart={onDragStart}
          onDragOver={onDragOver}
          onDrop={onDrop}
          onDragEnd={onDragEnd}
          onEdit={onEdit}
          onCrop={onCrop}
          onDelete={onDelete}
          getImageHeight={getImageHeight}
        />
      ))}
    </div>
  )
}
