import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

import { AuthModule } from './auth/auth.module';
import { SpaceModule } from './space/space.module';
import { IssuesModule } from './issues/issues.module';   // <-- ADD THIS
import { UsersModule } from './users/users.module';       // <-- ADD THIS TOO

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot(process.env.MONGO_URI!),

    // Feature modules
    AuthModule,
    UsersModule,
    SpaceModule,
    IssuesModule,
  ],
})
export class AppModule {}
