import { Document } from "mongoose";

export interface IImage {
  title: string;
  image: string;
  user: string;
  position:number;
  isActive:boolean;
  createdAt?: Date;
}
export interface ImageDocument extends Document, IImage {}