import { Expose } from 'class-transformer';


export class ImageOrderDto {
  @Expose()
   position!:number;

   @Expose()
   id!:string;
}
