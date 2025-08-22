import { Schema, model } from "mongoose";
import { ImageDocument } from "../entities/image.entity";

const imageSchema = new Schema<ImageDocument>(
  {
    title: { type: String, required: true },
    image: { type: String, required: true },
    user: { type: String, required: true },
    position:{type:Number,default:0},
    isActive:{type:Boolean,default:true},
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const ImageModel = model<ImageDocument>("Image", imageSchema);