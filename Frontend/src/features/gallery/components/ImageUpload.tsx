"use client"

import type React from "react"
import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { Upload, Plus, ImageIcon } from "lucide-react"

interface ImageUploadDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  isDragOver: boolean
  isUploading: boolean
  uploadProgress: number
  maxImages: number
  acceptedTypes: string[]
  onDrop: (e: React.DragEvent) => void
  onDragOver: (e: React.DragEvent) => void
  onDragLeave: (e: React.DragEvent) => void
  onFileSelect: (files: FileList | null) => void
}

export function ImageUploadDialog({
  open,
  onOpenChange,
  isDragOver,
  isUploading,
  uploadProgress,
  maxImages,
  acceptedTypes,
  onDrop,
  onDragOver,
  onDragLeave,
  onFileSelect,
}: ImageUploadDialogProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add Images to Gallery</DialogTitle>
        </DialogHeader>

        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            isDragOver ? "border-primary bg-primary/5" : "border-slate-300 dark:border-slate-600"
          }`}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
        >
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full">
              <Upload className="h-8 w-8 text-white" />
            </div>
          </div>
          <h3 className="text-lg font-semibold mb-2">Drop images here or click to browse</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            Supports JPEG, PNG, WebP, and GIF files. Maximum {maxImages} images.
          </p>
          <div className="flex gap-2 justify-center">
            <Button onClick={() => fileInputRef.current?.click()} disabled={isUploading} className="gap-2">
              <Plus className="h-4 w-4" />
              Browse Files
            </Button>
            <Button
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="gap-2"
            >
              <ImageIcon className="h-4 w-4" />
              Add Multiple
            </Button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept={acceptedTypes.join(",")}
            onChange={(e) => onFileSelect(e.target.files)}
            className="hidden"
          />
        </div>

        {isUploading && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Processing images...</span>
              <span>{Math.round(uploadProgress)}%</span>
            </div>
            <Progress value={uploadProgress} className="w-full" />
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
