import { Model, ObjectId } from "mongoose";
import { User } from "../user.schema";
import DBRepo from "./DB.repo";
import { InjectModel } from "@nestjs/mongoose";
import { Injectable } from "@nestjs/common";


@Injectable()
export class userRepo extends DBRepo<User>{
constructor(@InjectModel(User.name) private _userModel: Model<User>) {
    super(_userModel)
}
 
 async checkUserExistence(id:ObjectId):Promise<boolean>{
    return await this.findOne({filter:{_id:id}})!=null
  }


}