"use client"

import type React from "react"
import { useState, useRef, useCallback, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { toast } from "react-hot-toast"
import { Plus, ImageIcon } from "lucide-react"
import { BackgroundAnimations } from "../components/BgAnimations"
import { GalleryGrid } from "../components/GalleryGrid"
import { ImageUploadDialog } from "../components/ImageUpload"
import { ImageEditDialog } from "../components/ImageEdit"
import { ImageCropDialog } from "../components/ImageCrop"
import { TitleInputDialog } from "../components/TitleInput"
import { useAddImageMutation, useDeleteImageMutation, useGetAllImagesMutation, useUpdateImageMutation, useUpdateImageOrderMutation, useUploadeImageToCloudinaryMutation } from "@/features/auth/hooks/UserCustomHook"
import type { IImage } from "@/types/config/image"


interface ImageGalleryProps {
  initialImages?: IImage[]
  onImagesChange?: (images: IImage[]) => void
  maxImages?: number
  acceptedTypes?: string[]
}


export function ImageGallery({
  initialImages = [],
  onImagesChange,
  maxImages = 50,
  acceptedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"],
}: ImageGalleryProps) {
  const [images, setImages] = useState<IImage[]>(initialImages)
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)
  const [isDragOver, setIsDragOver] = useState(false)
  const [uploadProgress, setUploadProgress] = useState<number>(0)
  const [isUploading, setIsUploading] = useState(false)
  const [editingImage, setEditingImage] = useState<IImage | null>(null)
  const [croppingImage, setCroppingImage] = useState<IImage | null>(null)
  const [cropArea, setCropArea] = useState({ x: 0, y: 0, width: 100, height: 100 })
  const [pendingImages, setPendingImages] = useState<IImage[]>([])
  const [showTitleDialog, setShowTitleDialog] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)
  const cropCanvasRef = useRef<HTMLCanvasElement>(null)
  const cropImageRef = useRef<HTMLImageElement>(null)
  const uploadToCloudinaryMutation = useUploadeImageToCloudinaryMutation()
  const deleteImageMutation = useDeleteImageMutation()
  const updateImageOrderMutation = useUpdateImageOrderMutation()

  const [_isDragging, setIsDragging] = useState(false)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)
  const addImageMutation = useAddImageMutation()
  const getAllImagesMutation = useGetAllImagesMutation()
  const updateImageMutation = useUpdateImageMutation()

  const updateImages = useCallback(
    (newImages: IImage[]) => {
      setImages(newImages)
      onImagesChange?.(newImages)
    },
    [onImagesChange],
  )


  const fetchImages = () => {
    getAllImagesMutation.mutate(
      undefined,
      {
        onSuccess: (data) => {
          setImages(data.images)
        },
        onError: (error) => {
          console.log('error',error)
        }
      }
    )
  }

  useEffect(() => {
    fetchImages()
  }, [])


  const createPendingImage = (file: File): Promise<IImage> => {
    return new Promise((resolve) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        resolve({
          _id: `temp-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`, // Temporary ID for pending images
          image: e.target?.result as string,
          title: "",
          file,
        })
      }
      reader.readAsDataURL(file)
    })
  }

  const uploadToCloudinary = async (file: File): Promise<string> => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('upload_preset', "imagehub")
    try {
      const response = await uploadToCloudinaryMutation.mutateAsync(formData)
      const fullUrl = response.secure_url
      const uniquePath = new URL(fullUrl).pathname.split("/image/upload/")[1]
      return uniquePath
    } catch (error) {
      console.error('Cloudinary upload error:', error)
      throw new Error('Failed to upload image to Cloudinary')
    }
  }

  const addImagesToGallery = async () => {
    const validImages = pendingImages.filter((img) => img.title.trim() !== "")

    if (validImages.length === 0) {
      toast('Please provide titles for at least one image')
      return
    }

    setIsUploading(true)
    try {
      const finalImages: IImage[] = []
      const cloudinaryUrls: string[] = []

      for (let i = 0; i < validImages.length; i++) {
        const pending = validImages[i]
        let imageUrl = pending.image

        const isLocal = imageUrl.startsWith("data:image") || imageUrl.startsWith("blob:")
        const isShortCloudinaryPath = imageUrl.startsWith("v")

        if (isLocal) {
          imageUrl = await uploadToCloudinary(pending.file!)
        } else if (!isShortCloudinaryPath) {
          imageUrl = new URL(imageUrl).pathname.split("/image/upload/")[1]
        }

        cloudinaryUrls.push(imageUrl)

        const response = await addImageMutation.mutateAsync({
          url: imageUrl,
          title: pending.title,
        })
        const imageItem: IImage = {
          _id: response._id,
          image: imageUrl,
          title: pending.title,
        }

        finalImages.push(imageItem)
        setUploadProgress(((i + 1) / validImages.length) * 100)
      }

      updateImages([...images, ...finalImages])
      setPendingImages([])
      setShowTitleDialog(false)
      fetchImages()
      toast(`Successfully added ${finalImages.length} image(s) to gallery`)
    } catch (error) {
      toast('Error adding images to gallery')
      console.error('Error in addImagesToGallery:', error)
    } finally {
      setIsUploading(false)
      setUploadProgress(0)
    }
  }

  const handleFileSelect = async (files: FileList | null) => {
    if (!files) return

    const validFiles = Array.from(files).filter((file) => {
      if (!acceptedTypes.includes(file.type)) {
        toast(`${file.name} is not a supported image format`)
        return false
      }
      return true
    })

    if (images.length + validFiles.length > maxImages) {
      toast(`Maximum ${maxImages} images allowed`)
      return
    }

    setIsUploading(true)
    setUploadProgress(0)

    try {
      const newPendingImages: IImage[] = []

      for (let i = 0; i < validFiles.length; i++) {
        const pendingImage = await createPendingImage(validFiles[i])
        newPendingImages.push(pendingImage)
        setUploadProgress(((i + 1) / validFiles.length) * 100)
      }

      setPendingImages(newPendingImages)
      setShowTitleDialog(true)
    } catch (error) {
      toast('Failed to process some images')
    } finally {
      setIsUploading(false)
      setUploadProgress(0)
    }
  }

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragOver(false)
      handleFileSelect(e.dataTransfer.files)
    },
    [images, maxImages, acceptedTypes],
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleImageDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index)
    setIsDragging(true)
    e.dataTransfer.effectAllowed = "move"
  }

  const handleImageDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
    setDragOverIndex(index)
  }

  const handleImageDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault()

    console.log('dropIndex',dropIndex)

    if (draggedIndex === null || draggedIndex === dropIndex) {
      setIsDragging(false)
      setDragOverIndex(null)
      return
    }

    const newImages = [...images]
    const draggedImage = newImages[draggedIndex]
    newImages.splice(draggedIndex, 1)
    newImages.splice(dropIndex, 0, draggedImage)

    updateImages(newImages)
    setIsDragging(false)
    setDraggedIndex(null)
    setDragOverIndex(null)

    const updatedOrder = newImages.map((image, index) => ({
      id: image._id, 
      position: index, 
    }));
    
    updateImageOrderMutation.mutate(
      updatedOrder,
      {
        onSuccess: () => {
          toast('Image order updated successfully')
        },
        onError: (error) => {
          console.log('error',error)
        }
      }
    )
  }

  const handleImageDragEnd = () => {
    setIsDragging(false)
    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  const deleteImage = (id: string) => {
    deleteImageMutation.mutate(
      id,
      {
        onSuccess: () => {
          const newImages = images.filter((img) => img._id !== id)
          updateImages(newImages)
          toast('Image removed from gallery')
        },
        onError: (error) => {
          console.log('error',error)
        }
      }
    )
  }

  const saveImageEdit = (updatedImage: IImage) => {

    updateImageMutation.mutate(
      { 
        id: updatedImage._id, 
        title: updatedImage.title,
        image: updatedImage.image
      },
      {
        onSuccess: () => {
          const newImages = images.map((img) => (img._id === updatedImage._id ? updatedImage : img))
          updateImages(newImages)
          setEditingImage(null)
          toast('Image details saved successfully')
        },
        onError: (error) => {
          console.log('error',error)
        }
      }
    )
  }

  const handleCrop = () => {
    if (!cropCanvasRef.current || !cropImageRef.current || !croppingImage) return

    const canvas = cropCanvasRef.current
    const ctx = canvas.getContext("2d")
    const img = cropImageRef.current

    if (!ctx) return

    canvas.width = cropArea.width
    canvas.height = cropArea.height

    ctx.drawImage(img, cropArea.x, cropArea.y, cropArea.width, cropArea.height, 0, 0, cropArea.width, cropArea.height)

    canvas.toBlob(async (blob) => {
      if (blob) {
        const imageFile = new File([blob], `cropped-${Date.now()}.png`, { type: "image/png" })
        try {
          const uniquePath = await uploadToCloudinary(imageFile)
          const response = await addImageMutation.mutateAsync({
            url: uniquePath,
            title: croppingImage.title,
          })
          const updatedImages = images.map((img) =>
            img._id === croppingImage._id ? { ...img, _id: response._id, url: uniquePath } : img
          )
          updateImages(updatedImages)
          setCroppingImage(null)
          toast('Image has been cropped and saved successfully')
        } catch (error) {
          toast('Failed to save cropped image')
          console.error('Error in handleCrop:', error)
        }
      }
    }, "image/png")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      <BackgroundAnimations />

      <Button
        onClick={() => setShowAddForm(true)}
        className="fixed bottom-8 right-8 h-16 w-16 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 z-50 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 border-4 border-white"
        size="lg"
      >
        <Plus className="h-7 w-7 text-white" />
      </Button>

      <div className="container mx-auto px-6 py-8 relative z-10">
        {images.length > 0 ? (
          <GalleryGrid
            images={images}
            draggedIndex={draggedIndex}
            dragOverIndex={dragOverIndex}
            onDragStart={handleImageDragStart}
            onDragOver={handleImageDragOver}
            onDrop={handleImageDrop}
            onDragEnd={handleImageDragEnd}
            onEdit={(image) => setEditingImage(image)}
            onCrop={(image) => {
              setCroppingImage(image)
              setCropArea({ x: 0, y: 0, width: 200, height: 200 })
            }}
            onDelete={deleteImage}
          />
        ) : (
          <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
            <div className="p-12 rounded-3xl">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <ImageIcon className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-2xl font-semibold mb-3 text-gray-800">No images yet</h3>
              <p className="text-gray-500 mb-8 max-w-md">
                Start building your gallery by adding your first image. Drag and drop or click to upload.
              </p>
              <Button
                onClick={() => setShowAddForm(true)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-full"
              >
                <Plus className="h-5 w-5 mr-2" />
                Add Your First Image
              </Button>
            </div>
          </div>
        )}
      </div>

      <ImageUploadDialog
        open={showAddForm}
        onOpenChange={setShowAddForm}
        isDragOver={isDragOver}
        isUploading={isUploading}
        uploadProgress={uploadProgress}
        maxImages={maxImages}
        acceptedTypes={acceptedTypes}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onFileSelect={handleFileSelect}
      />

      <ImageEditDialog
        image={editingImage}
        editingImage={editingImage}
        onClose={() => setEditingImage(null)}
        onSave={saveImageEdit}
        onUpdateEditingImage={setEditingImage}
        onUploadImage={uploadToCloudinary}
      />

      <ImageCropDialog
        image={croppingImage}
        cropArea={cropArea}
        onClose={() => setCroppingImage(null)}
        onCrop={handleCrop}
        onCropAreaChange={setCropArea}
      />

      <TitleInputDialog
        open={showTitleDialog}
        onOpenChange={setShowTitleDialog}
        isUploading={isUploading}
        pendingImages={pendingImages}
        onUpdateTitle={(id, title) =>
          setPendingImages((prev) => prev.map((img) => (img._id === id ? { ...img, title } : img)))
        }
        onRemoveImage={(id) => setPendingImages((prev) => prev.filter((img) => img._id !== id))}
        onAddImages={addImagesToGallery}
        onCancel={() => {
          setPendingImages([])
          setShowTitleDialog(false)
        }}
      />

      <canvas ref={cropCanvasRef} className="hidden" />
    </div>
  )
}