import { userAxiosInstance } from "@/api/user.axios"
import clodAxios, { isAxiosError } from 'axios'


export const CLOUDINARY_URL = "https://api.cloudinary.com/v1_1/dujuwqvz5/image/upload";



export const uploadImageCloudinary = async (formdata: FormData) => {
  try {
      const response = await clodAxios.post(CLOUDINARY_URL, formdata)
      return response.data
  } catch (error) {
      console.log('error while uploding image', error)
      throw error
  }
}


export const getUserProfile = async () => {
  try {
    const response = await userAxiosInstance.get('/user/profile')
    return response.data
  } catch (error) {
    console.error('Failed to fetch user profile', error)
    throw new Error(isAxiosError(error) ? error.response?.data.message : 'error while fetching user profile')
  }
}


export const userLogout = async () => {
  try {
    await userAxiosInstance.post('/user/logout')
  } catch (error) {
    console.error('Logout failed', error)
    throw new Error(isAxiosError(error) ? error.response?.data.message : 'error while logout')
  }
}


export const addImage = async (image: string,title:string) => {
  try {
    const response = await userAxiosInstance.post('/user/image', { image,title })
    return response.data
  } catch (error) {
    console.error('Failed to add image', error)
    throw new Error(isAxiosError(error) ? error.response?.data.message : 'error while adding image')
  }
}

export const getAllImages = async () => {
  try {
    const response = await userAxiosInstance.get('/user/images')
    console.log('response-=-=-==-=-==-',response.data)
    return response.data
  } catch (error) {
    console.error('Failed to fetch user images', error)
    throw new Error(isAxiosError(error) ? error.response?.data.message : 'error while fetching user images')
  }
}

export const deleteImage = async (id: string) => {
  try {
    console.log('id 0000',id)
    const response = await userAxiosInstance.patch(`/user/image/${id}`)
    return response.data
  } catch (error) {
    console.error('Failed to delete image', error)
    throw new Error(isAxiosError(error) ? error.response?.data.message : 'error while deleting image')
  }
}

export const updateImageOrder = async (order: { id: string; position: number }[]) => {
  try {
    console.log('order',order)
    const response = await userAxiosInstance.put('/user/image/reorder', { order })
    return response.data
  } catch (error) {
    console.error('Failed to update image order', error)
    throw new Error(isAxiosError(error) ? error.response?.data.message : 'error while updating image order')
  }
}

export const resetPassword = async ( currentPassword: string, newPassword: string) => {
  try {
    const response = await userAxiosInstance.put(`/user/reset-password`, { currentPassword, newPassword })
    return response.data
  } catch (error) {
    console.error('Failed to reset password', error)
    throw new Error(isAxiosError(error) ? error.response?.data.message : 'error while resetting password')
  }
}


export const updateImage = async (id: string, title: string,image:string) => {
  try {
    const response = await userAxiosInstance.put(`/user/image/${id}`, { title,image })
    return response.data
  } catch (error) {
    console.error('Failed to update image', error)
    throw new Error(isAxiosError(error) ? error.response?.data.message : 'error while updating image')
  }
}



