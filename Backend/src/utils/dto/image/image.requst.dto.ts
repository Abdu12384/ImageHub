import { Expose } from "class-transformer";
import { IsNotEmpty, IsString, MaxLength } from "class-validator";

export class CreateImageDto {
  @Expose()
  @IsString()
  @IsNotEmpty({ message: "Title is required" })
  @MaxLength(100, { message: "Title must not exceed 100 characters" })
  title!: string;

  @Expose()
  @IsString()
  @IsNotEmpty({ message: "Image is required" })
  image!: string;
}
