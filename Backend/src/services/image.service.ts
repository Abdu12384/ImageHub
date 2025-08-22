import { inject, injectable } from "tsyringe";
import { IImageService } from "../interface/serviceInterface/image.service.interface";
import { IImageRepository } from "../interface/repositoryInterface/image-repository.interface";
import { ImageResponseDto } from "../utils/dto/image/image.repsonse.dto";
import { CustomError } from "../utils/customError";
import { HTTP_STATUS } from "../constants/statusCode";
import { plainToInstance } from "class-transformer";
import { ImageOrderDto } from "../utils/dto/image/Img.order.dto";







@injectable()
export class ImageService implements IImageService{
    constructor(
      @inject("IImageRepository") private _imageRepository: IImageRepository
    ){}
    
  async addImage(url: string, title: string,userId:string): Promise<ImageResponseDto> {

     let images = await this._imageRepository.findOne({image:url})
     if(images){
        throw new CustomError(
          "Image already exists",
          HTTP_STATUS.BAD_REQUEST);
     }
    
    const SavedImage = await this._imageRepository.save({
      image:url,
      title:title,
      user:userId
    })
    const imageResponseDto = plainToInstance(ImageResponseDto, SavedImage, { excludeExtraneousValues: true });
    
    return imageResponseDto;
  }

  //==============================================================

  async getAllImages(userId:string): Promise<ImageResponseDto[]> {
    const images = await this._imageRepository.findAll({user:userId,isActive:true,},0,10,{position:1})
    const imageResponseDto = plainToInstance(ImageResponseDto, images.items, { excludeExtraneousValues: true });
    return imageResponseDto;
  }
  
  //==============================================================

  async deleteImage(id:string): Promise<void> {
    await this._imageRepository.softDelete(id)
  }


    //==============================================================

  async updateImageOrder(id:string,order:ImageOrderDto[]): Promise<void> {

    for (const item of order) {
      await this._imageRepository.updateImageOrder(item.id, item.position);
    }
   }


    //==============================================================

    async updateImage(id:string,title:string,image:string): Promise<ImageResponseDto> {
      const images = await this._imageRepository.update({_id:id},{title,image});
      const imageResponseDto = plainToInstance(ImageResponseDto, images, { excludeExtraneousValues: true });
      return imageResponseDto;
    }

}
