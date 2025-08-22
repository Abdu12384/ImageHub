import { container } from "tsyringe";
import { IUserRepository } from "../interface/repositoryInterface/user-repository.interface";
import { UserRepository } from "../repositories/user.repository";
import { IImageRepository } from "../interface/repositoryInterface/image-repository.interface";
import { ImageRepository } from "../repositories/image.repositroy";




export class repositoryRegister {
    static registerRepository():void{
        container.register<IUserRepository>("IUserRepository", {
          useClass: UserRepository,
        });

        container.register<IImageRepository>("IImageRepository", {
          useClass: ImageRepository,
        });
    }
}
