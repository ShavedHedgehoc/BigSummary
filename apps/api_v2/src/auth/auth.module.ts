import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtModule } from '@nestjs/jwt';
import { AuthMobileService } from './auth.mobile.service';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.PRIVATE_KEY || 'VERY SECRET KEY',
      signOptions: {
        expiresIn: '24h',
      },
    }),
  ],
  providers: [AuthService, AuthMobileService],
  exports: [AuthService, AuthMobileService],
})
export class AuthModule {}
