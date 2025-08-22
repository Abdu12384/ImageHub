import { Request,Response } from "express";

export interface IImageController{
    addImage(req:Request,res:Response):Promise<void>;
    getAllImages(req:Request,res:Response):Promise<void>;
    deleteImage(req:Request,res:Response):Promise<void>;
    updateImageOrder(req:Request,res:Response):Promise<void>;
    updateImage(req:Request,res:Response):Promise<void>;
}
