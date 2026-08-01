import { Body, Controller, Get, Post, Req, UseGuards, ValidationPipe } from '@nestjs/common';
import { AuthService } from './auth.service';
import { confirmEmailDTO, loginDTO, resendEmailOTPDTO, signUpDTO } from './auth.dto';
import { authGuard, type IRequest } from 'src/common/guards/authentication.guard';

@Controller('/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signUp')
  async signUp(@Body(ValidationPipe) body:signUpDTO){
      const {data}=await this.authService.signUp(body)
      return data
  }

  @Post('confirmEmail')
   async confirmEmail(@Body() body:confirmEmailDTO){
    const {data}=await this.authService.confirmEmail(body)
    return data
   }

  @Post('resendConfirmEmail')
   async resendConfirmEmail(@Body() body:resendEmailOTPDTO){
    await this.authService.resendConfirmEmail(body)
   }

  @Post('login')
   async login(@Body() body: loginDTO) {
    const { data } = await this.authService.login(body);
    return {
      data,
    };
    }


  @Get("/profile")
  @UseGuards(authGuard)
     profile(@Req() req: IRequest) {
      return {
           data: req.user
      }
     } 
 
}
