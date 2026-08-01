import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";
import { GenderEnum, OTPTypeEnum, ProviderEnum, RoleEnum } from "src/common/enums/user.enum";




@Schema({
  timestamps: true,
  strict: true,
  strictQuery: true,
  toJSON: {
    virtuals: true,
    getters: true,
  },
  toObject: {
    virtuals: true,
    getters: true,
  },
})
export class User {
  
  @Prop({
    type: String,
    required: true,
    trim: true,
  })
  name!: string;

  @Prop({
    type:String,
    required:true
  })
  password!:string

  @Prop({
    type: Number,
    min: 10,
    max: 60,
  })
  age!: number;

  @Prop({
    type: Number,
    enum: GenderEnum,
  })
  gender!: GenderEnum;

  @Prop({
    type: String,
    required: function (this: User) {
      return this.provider == ProviderEnum.SYSTEM;
    },
  })
  phone!: string;

  @Prop({
    type: Number,
    enum: ProviderEnum,
  })
  provider!: ProviderEnum;


  @Prop({
  code: {
    type: String,
    max: 6,
    min: 6,

  },
  expiresIn: {
    type: Date,
  },
  type: {
    type: Number,
    default: OTPTypeEnum.SIGN_UP,
    enum: OTPTypeEnum,
  },
})
  otp!:{
    code:string,
    expiresIn:Date,
    type:OTPTypeEnum
  }

  @Prop({
  type: Boolean,
  default: false,
})
isEmailConfirmed!: boolean;

@Prop({
  type:String,
  required:true
})
email!:string

@Prop({
  type: String,
})
profilePic!: string;

@Prop({
  type: [String],
})
coverPics!: string[];

@Prop({
  type: Number,
  enum: RoleEnum,
  default: RoleEnum.USER,
})
role!: RoleEnum;

@Prop({
  type: Date,
})
changeCreditTime!: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);

export type HIUser = HydratedDocument<User>;

export const userModel=MongooseModule.forFeature([{ name: User.name, schema: UserSchema }])