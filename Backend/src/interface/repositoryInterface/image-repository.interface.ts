import { IBaseRepository } from "./base-repository.interface";
import { ImageDocument } from "../../entities/image.entity";

export interface IImageRepository extends IBaseRepository<ImageDocument> {
  softDelete(id: string): Promise<ImageDocument | null>
  updateImageOrder(id: string, order: number): Promise<void>
}