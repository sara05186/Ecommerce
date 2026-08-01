import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
ConfigModule.forRoot({
  envFilePath: './config/.env'
}),
MongooseModule.forRoot(process.env.DB_URL_LOCAL!)
,
AuthModule
],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
