import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { UsersModule } from '../users/users.module.js';
import { JwtModule } from '@nestjs/jwt';
import { JwtGuard } from './jwtGuard.guard.js';
import { JwtStrategy } from './jwtStrategy.strategy.js';

@Module({
  imports: [
    UsersModule,
    JwtModule.register({
      global: true,
      secret: 'Meow-Meow',
      signOptions: {
        expiresIn: '1H',
      },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtGuard, JwtStrategy],
})
export class AuthModule {}
