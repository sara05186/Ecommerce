import { IsEmail, IsNumber, IsOptional, IsString, IsStrongPassword, Length } from "class-validator";

export class signUpDTO{
    @IsString()
    @Length(3,10)
    name!:string;
    @IsNumber()
    age!:number
    @IsEmail()
    email!:string
    @IsString()
    @IsStrongPassword()
    password!:string
    @IsString()
    confirmPassword!:string
    @IsString()
    @IsOptional()
    phone?:string
}

export class confirmEmailDTO{
    @IsEmail()
    email!:string
   
    @IsString()
    otp!:string
}

export class resendEmailOTPDTO{
    @IsEmail()
    email!:string
}

export class loginDTO{
    @IsEmail()
    email!:string
    @IsString()
    password!:string
}