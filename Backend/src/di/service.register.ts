import { container } from "tsyringe";
import { IAuthService } from "../interface/serviceInterface/auth.service.interface";
import { AuthService } from "../services/auth.service";
import { IUserService } from "../interface/serviceInterface/user.service.interface";
import { UserService } from "../services/user.service";
import { IImageService } from "../interface/serviceInterface/image.service.interface";
import { ImageService } from "../services/image.service";

export class serviceRegister {
  static registerService(): void {
    container.register<IAuthService>("IAuthService", {
      useClass: AuthService,
    });

    container.register<IUserService>("IUserService", {
      useClass: UserService,
    });

    container.register<IImageService>("IImageService", {
      useClass: ImageService,
    });

  }
}
