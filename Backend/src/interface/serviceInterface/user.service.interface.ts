import { IUser } from "../../entities/user.entity";

export interface IUserService{
    execute(id:string):Promise<IUser>
    resetPassword(id:string,currentPassword:string,newPassword:string):Promise<IUser>
  }
