import { forwardRef, Inject, Injectable } from '@nestjs/common';
import type { TLoginInput, TLoginResponse, TRegisteredUser } from '@repo/schemas';
import { IMobileAuthService } from '@repo/trpc';
import { AuthService } from './auth.service';

@Injectable()
export class AuthMobileService implements IMobileAuthService {
  constructor(
    @Inject(forwardRef(() => AuthService))
    private authService: AuthService,
  ) {}

  async login(input: TLoginInput): Promise<TLoginResponse> {
    return await this.authService.login(input);
  }
  async me(userId: number): Promise<TRegisteredUser> {
    return await this.authService.me(userId);
  }
}
