import { ImageResponseDto } from "../../utils/dto/image/image.repsonse.dto";
import { ImageOrderDto } from "../../utils/dto/image/Img.order.dto";

export interface IImageService{
    addImage(url:string,title:string,userId:string):Promise<ImageResponseDto>;
    getAllImages(userId:string):Promise<ImageResponseDto[]>;
    deleteImage(id:string):Promise<void>;
    updateImageOrder(id:string,order:ImageOrderDto[]):Promise<void>;
    updateImage(id:string,title:string,image:string):Promise<ImageResponseDto>;
}