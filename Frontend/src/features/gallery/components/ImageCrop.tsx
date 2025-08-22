"use client"

import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Crop } from "lucide-react"
import type { IImage } from "@/types/config/image"
import { CLOUDINARY_BASE_URL } from "@/types/config/config"


interface CropArea {
  x: number
  y: number
  width: number
  height: number
}

interface ImageCropDialogProps {
  image: IImage | null
  cropArea: CropArea
  onClose: () => void
  onCrop: () => void
  onCropAreaChange: (area: CropArea) => void
}

export function ImageCropDialog({ image, cropArea, onClose, onCrop, onCropAreaChange }: ImageCropDialogProps) {
  const cropImageRef = useRef<HTMLImageElement>(null)

  if (!image) return null

  return (
    <Dialog open={!!image} onOpenChange={() => onClose()}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Crop Image</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="relative bg-muted rounded-lg overflow-hidden">
            <img
              ref={cropImageRef}
              src={CLOUDINARY_BASE_URL + image.image || "/placeholder.svg"}
              alt={image.title}
              className="max-w-full h-auto"
              style={{ maxHeight: "400px" }}
            />
            <div
              className="absolute border-2 border-primary bg-primary/20"
              style={{
                left: cropArea.x,
                top: cropArea.y,
                width: cropArea.width,
                height: cropArea.height,
                cursor: "move",
              }}
              onMouseDown={(e) => {
                const startX = e.clientX - cropArea.x
                const startY = e.clientY - cropArea.y

                const handleMouseMove = (e: MouseEvent) => {
                  onCropAreaChange({
                    ...cropArea,
                    x: Math.max(0, e.clientX - startX),
                    y: Math.max(0, e.clientY - startY),
                  })
                }

                const handleMouseUp = () => {
                  document.removeEventListener("mousemove", handleMouseMove)
                  document.removeEventListener("mouseup", handleMouseUp)
                }

                document.addEventListener("mousemove", handleMouseMove)
                document.addEventListener("mouseup", handleMouseUp)
              }}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Width</Label>
              <Input
                type="number"
                value={cropArea.width}
                onChange={(e) =>
                  onCropAreaChange({
                    ...cropArea,
                    width: Number.parseInt(e.target.value) || 100,
                  })
                }
                min="50"
              />
            </div>
            <div className="space-y-2">
              <Label>Height</Label>
              <Input
                type="number"
                value={cropArea.height}
                onChange={(e) =>
                  onCropAreaChange({
                    ...cropArea,
                    height: Number.parseInt(e.target.value) || 100,
                  })
                }
                min="50"
              />
            </div>
          </div>
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={onCrop} className="gap-2">
              <Crop className="h-4 w-4" />
              Apply Crop
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
