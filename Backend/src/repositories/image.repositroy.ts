import { injectable } from "tsyringe";
import { ImageDocument } from "../entities/image.entity";
import { IImageRepository } from "../interface/repositoryInterface/image-repository.interface";
import { ImageModel } from "../models/image.model";
import { BaseRepository } from "./base.repository";
import { Types } from "mongoose";




@injectable()
export class ImageRepository extends BaseRepository<ImageDocument> implements IImageRepository{
  constructor(){
    super(ImageModel)
 }
 async softDelete(id: string): Promise<ImageDocument | null> {
  const objectId = new Types.ObjectId(id);

  // Find and update the document
  const updatedImage = await ImageModel.findOneAndUpdate(
      { _id: objectId },
      { isActive: false },
      { new: true } // return the updated document
  );

  return updatedImage;
}

async updateImageOrder(id: string, order: number): Promise<void> {
  await this.model.updateOne(
    { _id: id }, 
    { $set: { position: order } }
  );
}
}