import { Module } from '@nestjs/common';
import { userModel } from 'src/DB/user.schema';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { userRepo } from 'src/DB/Repo/user.repo';
import { SecurityService } from 'src/common/modules/security/security.service';
import { SecurityModule } from 'src/common/modules/security/security.module';
import { EmailService } from 'src/common/email/email.service';
import { TokenService } from 'src/common/modules/tokens/token.service';
import { JwtService } from '@nestjs/jwt';

@Module({
  controllers: [AuthController],
  providers: [AuthService,userRepo,SecurityService,EmailService,JwtService,TokenService],
  imports:[userModel]
})
export class AuthModule {}
