import { inject, injectable } from "tsyringe";
import { IImageController } from "../interface/controllerInterface/image-controller.interface";
import { Request,Response } from "express";
import { handleErrorResponse } from "../utils/error.handler";
import { HTTP_STATUS } from "../constants/statusCode";
import { SUCCESS_MESSAGES } from "../constants/message";
import { IImageService } from "../interface/serviceInterface/image.service.interface";
import { CustomRequest } from "../utils/jwt";






@injectable()
export class ImageController implements IImageController{
     constructor(
        @inject("IImageService") private _imageService: IImageService
     )
     {}


    //===============================================================
    async addImage(req:Request,res:Response):Promise<void>{
        try {
            const {image,title} = req.body;
            console.log('image ------',req.body)
            const {id} = (req as unknown as CustomRequest).user;
            const images = await this._imageService.addImage(
                image,
                title,
                id
            );
            res.status(HTTP_STATUS.OK).json({
                success:true,
                message:SUCCESS_MESSAGES.CREATED,
                images
            })
        } catch (error) {
            handleErrorResponse(res,error);
        }
    }


    //============================================================

    async getAllImages(req:Request,res:Response):Promise<void>{
        try {
            const {id} = (req as unknown as CustomRequest).user;
            const images = await this._imageService.getAllImages(id);
            res.status(HTTP_STATUS.OK).json({
                success:true,
                message:SUCCESS_MESSAGES.FETCHED,
                images
            })
        } catch (error) {
            handleErrorResponse(res,error);
        }
    }


    
//=================================================================

    async deleteImage(req:Request,res:Response):Promise<void>{
        try {
            const id = req.params.id;
            const images = await this._imageService.deleteImage(id);
            res.status(HTTP_STATUS.OK).json({
                success:true,
                message:SUCCESS_MESSAGES.DELETED,
                images
            })
        } catch (error) {
            handleErrorResponse(res,error);
        }
    }


    //============================================================

    async updateImageOrder(req:Request,res:Response):Promise<void>{
        try {
            const {id} = (req as unknown as CustomRequest).user;
            const {order} = req.body;
            console.log('order ----------',order)
            const images = await this._imageService.updateImageOrder(id,order);
            res.status(HTTP_STATUS.OK).json({
                success:true,
                message:SUCCESS_MESSAGES.UPDATED,
                images
            })
        } catch (error) {
            handleErrorResponse(res,error);
        }
    }


    //============================================================

    async updateImage(req:Request,res:Response):Promise<void>{
        try {
            const {id} = req.params;
            const {title,image} = req.body;
            const images = await this._imageService.updateImage(id,title,image);
            res.status(HTTP_STATUS.OK).json({
                success:true,
                message:SUCCESS_MESSAGES.UPDATED,
                images
            })
        } catch (error) {
            handleErrorResponse(res,error);
        }
    }
}