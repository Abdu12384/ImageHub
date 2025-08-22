import { useMutation } from "@tanstack/react-query"
import { getUserProfile, userLogout, addImage, uploadImageCloudinary, getAllImages, deleteImage, updateImageOrder, resetPassword, updateImage } from "../service/userService"








export const useUploadeImageToCloudinaryMutation = () => {
  return useMutation({
      mutationFn: async (formData: FormData) => {
          return await uploadImageCloudinary(formData)
      },
  })
}



export const useGetUserProfileMutation = () =>{
  return useMutation({
    mutationFn: () => getUserProfile(),
  })
}



export const useLogoutMutation = () =>{
  return useMutation({
    mutationFn: () => userLogout(),
  })
}


export const useAddImageMutation = () => {
  return useMutation({
    mutationFn: ({url,title}: {url:string,title:string}) => addImage(url,title),
  })
}

export const useGetAllImagesMutation = () => {
  return useMutation({
    mutationFn: () => getAllImages(),
  })
}

export const useDeleteImageMutation = () => {
  return useMutation({
    mutationFn: (id: string) => deleteImage(id),
  })
}


export const useUpdateImageOrderMutation = () => {
  return useMutation({
    mutationFn: (order: { id: string; position: number }[]) => updateImageOrder(order),
  })
}

export const useResetPasswordMutation = () => {
  return useMutation({
    mutationFn: ({ currentPassword, newPassword }: { currentPassword: string, newPassword: string }) => resetPassword(currentPassword, newPassword),
  })
}
  

export const useUpdateImageMutation = () => {
  return useMutation({
    mutationFn: ({ id, title,image }: { id: string, title: string,image:string }) => updateImage (id, title,image),
  })
}
  