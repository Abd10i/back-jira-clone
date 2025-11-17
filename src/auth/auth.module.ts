import { Module } from '@nestjs/common';
import { JwtModule,JwtModuleOptions } from '@nestjs/jwt';

import { PassportModule } from '@nestjs/passport';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { AuthService } from './auth.service'; // ✅ <-- Fix 2
import { AuthController } from './auth.controller';
import { User, UserSchema } from '../users/models/user.schema';
import { UsersModule } from '../users/users.module';
import { JwtStrategy } from './jwt/jwt.strategy';
import { JwtAuthGuard } from './jwt/jwt-auth.guard';

@Module({
  imports: [
    PassportModule,
    UsersModule,
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
   useFactory: (configService: ConfigService) =>
  ({
    secret: configService.get<string>('JWT_SECRET'),
    signOptions: { expiresIn: configService.get<string>('JWT_EXPIRES_IN') || '1d' },
  } as JwtModuleOptions),
 }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy, JwtAuthGuard],
  exports: [AuthService,JwtAuthGuard],
})
export class AuthModule {}
