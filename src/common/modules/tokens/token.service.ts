import { BadRequestException, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService, JwtSignOptions } from "@nestjs/jwt";
import { TokenTypeEnum } from "./token.enum";
import { userRepo } from "src/DB/Repo/user.repo";




@Injectable()
export class TokenService{
    
    constructor(private readonly _jwtService:JwtService,
      private readonly _userRepo:userRepo
    ){
    }
async generateToken({
  payload,
  secret,
  options,
}: {
  payload: object;
  secret: string;
  options: JwtSignOptions;
}) {
  options.secret = secret;

  const token = await this._jwtService.signAsync(
    payload,
    options,
  );

  return token;
}

async verify({
  token,
  secret,
}: {
  token: string;
  secret: string;
}) {
  const payload = await this._jwtService.verifyAsync(
    token,
    { secret },
  );

  return payload;
}

async decodeToken(token: string) {
  if (!token) {
    throw new UnauthorizedException()
  }

  const { email, _id, jti, iat } = await this.verify({ token, secret: process.env.TOKEN_SIGNATURE_User_ACCESS as string }) as {
    email: string,
    jti: string,
    iat: number,
    _id: string
  }

  const user = await this._userRepo.findOne({
    filter: {
      _id,
      isEmailConfirmed: true
    }
  })

  if (!user) {
    throw new UnauthorizedException()
  }

  if (iat * 1000 <= user.changeCreditTime?.getTime()) {
    throw new BadRequestException('login again')
  }

  return user
}


}