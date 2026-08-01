import mongoose, { CreateOptions, Model, MongooseUpdateQueryOptions, ProjectionType, QueryFilter, QueryOptions, Types, UpdateQuery } from "mongoose";

abstract class DBRepo<T>{
 constructor (protected model:Model<T>){ }

 public async create({data,options}:
    {data:any,
      options?:CreateOptions  
    }):Promise<any>{
    return await this.model.create(data,options)
 }

 public async findOne({filter,projection,options}:{
    filter?:QueryFilter<T>,
    projection?:ProjectionType<T>,
    options?:QueryOptions<T>
 }){
    return await this.model.findOne(filter,projection,options)
 }

 public async find({filter,projection,options}:{
    filter?:QueryFilter<T>,
    projection?:ProjectionType<T>,
    options?:QueryOptions<T>
 }){
    return await this.model.find(filter,projection,options)
 }

 public async findById({id,projection,options}:{
    id:string|Types.ObjectId
    projection?:ProjectionType<T>,
    options?:QueryOptions<T>
 }){
    return await this.model.findById(id,projection,options)
 }

 public async paginate({filter,projection,options,page=1,size=3}:{
    filter?:QueryFilter<T>,
    projection?:ProjectionType<T>,
    options?:QueryOptions<T>,
    page?:number,
    size?:number
 }){
   const skip=(page-1)*size
   const posts=await this.model.find(filter,projection,options).skip(skip).limit(size)
   const totalDoc=await this.model.countDocuments(filter)
   return {
      posts,
      totalDoc,
      page,
      totalPages:Math.ceil(totalDoc/size)
   }
 }
 public async updateOne({filter,update,options}:
      {filter:QueryFilter<T>,update:UpdateQuery<T>,options?:MongooseUpdateQueryOptions<T>}){
   return await this.model.updateOne(filter,update,options)
}


public async findOneAndUpdate({filter,update,options}:
      {filter:QueryFilter<T>,update:UpdateQuery<T>,options?:MongooseUpdateQueryOptions<T>}){
   return await this.model.findOneAndUpdate(filter,update,options)
}



}
export default DBRepo