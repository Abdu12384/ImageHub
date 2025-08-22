import { Request, Response } from "express";

export interface IUserController{
    getUserProfile(req:Request,res:Response):Promise<void>
    resetPassword(req:Request,res:Response):Promise<void>
}