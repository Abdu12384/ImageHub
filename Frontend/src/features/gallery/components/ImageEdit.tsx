// "use client"

// import { Button } from "@/components/ui/button"
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { CLOUDINARY_BASE_URL } from "@/types/config/config"
// import type { IImage } from "@/types/config/image"
// import { Save } from "lucide-react"


// interface ImageEditDialogProps {
//   image: IImage | null
//   editingImage: IImage | null
//   onClose: () => void
//   onSave: (image: IImage) => void
//   onUpdateEditingImage: (updater: (prev: IImage | null) => IImage | null) => void
// }

// export function ImageEditDialog({ image, editingImage, onClose, onSave, onUpdateEditingImage }: ImageEditDialogProps) {
//   if (!image) return null

//   return (
//     <Dialog open={!!image} onOpenChange={() => onClose()}>
//       <DialogContent className="sm:max-w-md">
//         <DialogHeader>
//           <DialogTitle>Edit Image</DialogTitle>
//         </DialogHeader>
//         <div className="space-y-4">
//           <div className="aspect-video relative overflow-hidden rounded-lg bg-muted">
//             <img src={CLOUDINARY_BASE_URL + image.image || "/placeholder.svg"} alt={image.title} className="w-full h-full object-cover" />
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="title">Title</Label>
//             <Input
//               id="title"
//               value={editingImage?.title || image.title}
//               onChange={(e) => onUpdateEditingImage((prev) => (prev ? { ...prev, title: e.target.value } : null))}
//               placeholder="Enter image title"
//             />
//           </div>
//           <div className="flex gap-2 justify-end">
//             <Button variant="outline" onClick={onClose}>
//               Cancel
//             </Button>
//             <Button onClick={() => editingImage && onSave(editingImage)} className="gap-2">
//               <Save className="h-4 w-4" />
//               Save Changes
//             </Button>
//           </div>
//         </div>
//       </DialogContent>
//     </Dialog>
//   )
// }
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CLOUDINARY_BASE_URL } from "@/types/config/config"
import type { IImage } from "@/types/config/image"
import { Save } from "lucide-react"

interface ImageEditDialogProps {
  image: IImage | null
  editingImage: IImage | null
  onClose: () => void
  onSave: (image: IImage) => void
  onUpdateEditingImage: (updater: (prev: IImage | null) => IImage | null) => void
  onUploadImage: (file: File) => Promise<string> // ⬅️ add a callback that uploads to Cloudinary and returns URL
}

export function ImageEditDialog({
  image,
  editingImage,
  onClose,
  onSave,
  onUpdateEditingImage,
  onUploadImage,
}: ImageEditDialogProps) {
  const [uploading, setUploading] = useState(false)

  if (!image) return null

  // 🟢 handle file selection
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return
    const file = e.target.files[0]

    try {
      setUploading(true)
      const uploadedUrl = await onUploadImage(file) // upload file to Cloudinary
      onUpdateEditingImage((prev) => (prev ? { ...prev, image: uploadedUrl } : null))
    } catch (err) {
      console.error("Image upload failed", err)
    } finally {
      setUploading(false)
    }
  }

  return (
    <Dialog open={!!image} onOpenChange={() => onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Image</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          {/* Image preview */}
          <div className="aspect-video relative overflow-hidden rounded-lg bg-muted">
            <img
              src={CLOUDINARY_BASE_URL + (editingImage?.image || image.image) || "/placeholder.svg"}
              alt={image.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Replace image input */}
          <div className="space-y-2">
            <Label htmlFor="file">Change Image</Label>
            <Input id="file" type="file" accept="image/*" onChange={handleFileChange} />
            {uploading && <p className="text-sm text-gray-500">Uploading...</p>}
          </div>

          {/* Edit title */}
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={editingImage?.title || image.title}
              onChange={(e) =>
                onUpdateEditingImage((prev) => (prev ? { ...prev, title: e.target.value } : null))
              }
              placeholder="Enter image title"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              disabled={uploading}
              onClick={() => editingImage && onSave(editingImage)}
              className="gap-2"
            >
              <Save className="h-4 w-4" />
              Save Changes
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
