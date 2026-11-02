import { BadRequestException, Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { Users } from '../users/entities/users.entity.js';
import { RegisterUserDto } from './dtos/register-user.dto.js';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from '../users/dtos/create-user.dto.js';
import { LoginDto } from './dtos/login.dto.js';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly UsersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async registerUser(user: RegisterUserDto): Promise<Users | undefined> {
    try {
      const pass = user.password;
      const hashPass = await bcrypt.hash(pass, 10);
      user.password = hashPass;
      let createUserDto: CreateUserDto = { ...user };

      return this.UsersService.createUser(createUserDto);
    } catch {
      throw new BadRequestException('the process is failed');
    }
  }

  async login(login: LoginDto): Promise<string> {
    try {
      const user = await this.UsersService.getUserById(login.id);
      if (user != null && typeof user != 'string') {
        const matchPass = await bcrypt.compare(login.password, user.password);
        if (matchPass) {
          const payloads = {
            id: user.id,
            email: user.email,
            role: user.role,
          };

          const access_token = this.jwtService.sign(payloads);
          return access_token;
        } else {
          return 'Incorrect Password';
        }
      } else {
        return `user with id ${login.id} not found`;
      }
    } catch {
      throw new BadRequestException('Something Went Wrong');
    }
  }
}
