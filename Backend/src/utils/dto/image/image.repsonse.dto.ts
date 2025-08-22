import { Expose } from 'class-transformer';
import { Transform } from 'class-transformer';

export class ImageResponseDto {
  @Expose()
  @Transform(({ obj }) => obj._id.toString()) // always convert ObjectId to string
  _id!: string;

  @Expose()
  title!: string;

  @Expose()
  image!: string;

 @Expose()
  user!: string;

//  @Expose()
//   createdAt!: Date;
}
