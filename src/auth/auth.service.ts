import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from 'src/DB/user.schema';
import { confirmEmailDTO, loginDTO, resendEmailOTPDTO, signUpDTO } from './auth.dto';
import { userRepo } from 'src/DB/Repo/user.repo';
import { SecurityService } from 'src/common/modules/security/security.service';
import { EmailService } from 'src/common/email/email.service';
import { OTPTypeEnum } from 'src/common/enums/user.enum';
import { TokenService } from 'src/common/modules/tokens/token.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly _userRepo:userRepo,
    private readonly _securityService:SecurityService,
    private readonly _emailService:EmailService,
    private readonly _tokenService:TokenService

    
  ) {}

  async signUp(body:signUpDTO){
    const exists=await this._userRepo.findOne({
      filter:{
        email:body.email
      }
    })
    if(exists)
      throw new BadRequestException("user already exists")

    body.password=await this._securityService.createHash({data:body.password})
    console.log({pass:body.password})
    if(body.phone)
    body.phone=await this._securityService.encryption({data:body.phone})

    const user=await this._userRepo.create({
      data:{
        email:body.email,
        password:body.password,
        phone:body.phone,
        name:body.name,
        age:body.age


      }
    })

    await this._emailService.sendOtp(body.email,OTPTypeEnum.SIGN_UP)

    return {data:user}
  }

  async  confirmEmail(bodyData:confirmEmailDTO) {
    const { email, otp } = bodyData;

    // 1. Find the user in the database who hasn't confirmed their email yet
    const user = await this._userRepo.findOne({
        filter: { email, isEmailConfirmed: false ,'otp.code':otp,
        'otp.type':OTPTypeEnum.SIGN_UP},
    });

    if (!user) {
        throw new BadRequestException("Invalid email or email already confirmed");
    }

    // 2. Retrieve the stored hashed OTP from DB
    const storedOtp =user.otp
     if (storedOtp.expiresIn.getTime() < Date.now() )
       throw new BadRequestException("OTP Expired");
    

    // 3. Update the user record to confirmed and save changes
    user.isEmailConfirmed = true;
    await user.save();

    return {data:user}
}

async resendConfirmEmail(body:resendEmailOTPDTO){
      await this._emailService.sendOtp(body.email,OTPTypeEnum.SIGN_UP)
}

async login(body:loginDTO) {
  const user = await this._userRepo.findOne({filter:{email:body.email}});

  if (!user) {
    throw new BadRequestException('in-valid credentials');
  }

  if (
    !(await this._securityService.compare({
      cipher: user.password,
      text: body.password,
    }))
  ) {
    throw new BadRequestException('in-valid credentials');
  }

  const accessToken = await this._tokenService.generateToken({
    payload: { _id: user._id },
    secret: process.env.TOKEN_SIGNATURE_User_ACCESS as string,
    options: {
      expiresIn: '30M',
    },
  });

  const refreshToken = await this._tokenService.generateToken({
    payload: { _id: user._id },
    secret: process.env.TOKEN_SIGNATURE_User_REFRESH as string,
    options: {
      expiresIn: '7D',
    },
  });

  return {
    data: {
      accessToken,
      refreshToken,
    },
  };
}

}
