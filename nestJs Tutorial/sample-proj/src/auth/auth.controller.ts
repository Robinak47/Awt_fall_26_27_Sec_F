import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterUserDto } from './dtos/register-user.dto.js';
import { Users } from '../users/entities/users.entity.js';
import { LoginDto } from './dtos/login.dto.js';
import { JwtGuard } from './jwtGuard.guard.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post('registration')
  async registerUser(
    @Body() user: RegisterUserDto,
  ): Promise<Users | undefined> {
    return this.authService.registerUser(user);
  }

  @Post('login')
  async login(@Body() login: LoginDto): Promise<string> {
    return await this.authService.login(login);
  }

  @Get('sayMyName')
  @UseGuards(JwtGuard)
  sayMyName() {
    return 'heigenburg';
  }
}
