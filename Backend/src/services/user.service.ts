import { IUser } from "../entities/user.entity";
import { IUserService } from "../interface/serviceInterface/user.service.interface";
import { inject, injectable } from "tsyringe";
import { IUserRepository } from "../interface/repositoryInterface/user-repository.interface";
import { CustomError } from "../utils/customError";
import { HTTP_STATUS } from "../constants/statusCode";
import { ERROR_MESSAGES } from "../constants/message";
import { plainToInstance } from "class-transformer";
import { UserResponseDto } from "../utils/dto/user/user.response.dto";
import { comparePassword, hashPassword } from "../utils/bycript";







@injectable()
export class UserService implements IUserService{
    constructor(
        @inject("IUserRepository") private _userRepository: IUserRepository
    ){}


    async execute(id:string):Promise<UserResponseDto>{
        const userInfo = await this._userRepository.findById(id);
        if(!userInfo){
            throw new CustomError(ERROR_MESSAGES.USER_NOT_FOUND,HTTP_STATUS.NOT_FOUND);
        }
        const userResponseDto = plainToInstance(UserResponseDto, userInfo, { excludeExtraneousValues: true });
        return userResponseDto;
    }


    async resetPassword(id:string,currentPassword:string,newPassword:string):Promise<UserResponseDto>{
        const user = await this._userRepository.findById(id);

        if(!user){
            throw new CustomError(ERROR_MESSAGES.USER_NOT_FOUND,HTTP_STATUS.NOT_FOUND);
        }

        const isPasswordMatch = await comparePassword(currentPassword,user.password!);

        if(!isPasswordMatch){
            throw new CustomError(ERROR_MESSAGES.INVALID_CREDENTIALS,HTTP_STATUS.BAD_REQUEST);
        }

        if(user.password === newPassword ){
            throw new CustomError(ERROR_MESSAGES.PASSWORD_SAME,HTTP_STATUS.BAD_REQUEST);
        }

        
        const hashedPassword = await hashPassword(newPassword);
        
        await this._userRepository.update({_id:user._id}, {password:hashedPassword});
        const userResponseDto = plainToInstance(UserResponseDto, user, { excludeExtraneousValues: true });
        return userResponseDto;
    }
    
}
  