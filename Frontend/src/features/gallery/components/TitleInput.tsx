"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader, Plus, X } from "lucide-react"
import type { IImage } from "@/types/config/image"

interface TitleInputDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  isUploading: boolean
  pendingImages: IImage[]
  onUpdateTitle: (id: string, title: string) => void
  onRemoveImage: (id: string) => void
  onAddImages: () => void
  onCancel: () => void
}

export function TitleInputDialog({
  open,
  onOpenChange,
  isUploading,
  pendingImages,
  onUpdateTitle,
  onRemoveImage,
  onAddImages,
  onCancel,
}: TitleInputDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add Titles for Your Images</DialogTitle>
          <p className="text-sm text-muted-foreground">
            Provide a title for each image before adding them to your gallery
          </p>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pendingImages.map((pendingImage) => (
              <Card key={pendingImage._id} className="relative">
                <CardContent className="p-4 space-y-3">
                  <div className="aspect-video relative overflow-hidden rounded-lg bg-muted">
                    <img
                      src={ pendingImage.image || "/placeholder.svg"}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />  
                    <Button
                      size="sm"
                      variant="destructive"
                      className="absolute top-2 right-2 h-6 w-6 p-0"
                      onClick={() => onRemoveImage(pendingImage._id)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor={`title-${pendingImage._id}`}>Title *</Label>
                    <Input
                      id={`title-${pendingImage._id}`}
                      value={pendingImage.title}
                      onChange={(e) => onUpdateTitle(pendingImage._id, e.target.value)}
                      placeholder="Enter image title"
                      className={pendingImage.title.trim() === "" ? "border-destructive" : ""}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {pendingImages.length > 0 && (
            <div className="flex gap-2 justify-end pt-4 border-t">
              <Button variant="outline" onClick={onCancel}>
                Cancel
              </Button>
              {isUploading ? (
                <Button disabled className="gap-2">
                  <Loader className="h-4 w-4" />
                  Uploading...
                </Button>
              ) : (
                <Button onClick={onAddImages} className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add {pendingImages.filter((img) => img.title.trim() !== "").length} Images
                </Button>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
