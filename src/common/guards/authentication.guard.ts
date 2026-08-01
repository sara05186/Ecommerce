import { BadRequestException, CanActivate, ExecutionContext, Injectable } from "@nestjs/common"
import { TokenService } from "../modules/tokens/token.service"
import { HIUser } from "src/DB/user.schema"
import { Request } from "express"

export interface IRequest extends Request{
  user:HIUser
}

@Injectable()
export class authGuard implements CanActivate {
  constructor(private readonly _tokenService: TokenService) { }
  async canActivate(context: ExecutionContext): Promise<boolean> {

    const contextType = context.getType()
    let authorization!: string
    let request!: IRequest
    switch (contextType) {
      case "http":
        request = context.switchToHttp().getRequest()
        authorization = request.headers.authorization as string
        break;
      default:
        break;
    }
    const user = await this._tokenService.decodeToken(authorization)

    if(!user){
        throw new BadRequestException("invalid user")
    }
    request.user = user
    return true
  }
}