import {
  BadGatewayException,
  BadRequestException,
  Injectable,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Users } from './entities/users.entity.js';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dtos/create-user.dto.js';
import { UpdateUserDto } from './dtos/update-user.dto.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users) private readonly userRepo: Repository<Users>,
  ) {}

  async createUser(user: CreateUserDto): Promise<Users> {
    try {
      const usr = await this.userRepo.create(user);
      return await this.userRepo.save(usr);
    } catch {
      throw new BadRequestException('User failed to create');
    }
  }

  async getAllUsers(): Promise<Users[]> {
    return await this.userRepo.find({
      select: {
        id: true,
        name: true,
        age: true,
        email: true,
        gender: true,
        address: true,
        isBangladeshi: true,
      },

      withDeleted: true,
    });
  }

  async getUserById(id: string): Promise<Users | string> {
    const user = await this.userRepo.findOne({
      where: {
        id: id,
      },
    });

    if (user) {
      return user;
    } else {
      return `user with id ${id} not found`;
    }
  }

  async deleteUserById(id: string): Promise<string> {
    const res = (await this.userRepo.delete(id)).affected;

    if (res != null && res > 0) {
      return `user with id ${id} deleted`;
    } else {
      return `user with id ${id} not found`;
    }
  }

  async deleteUserByIdSoft(id: string): Promise<string> {
    const res = (await this.userRepo.softDelete(id)).affected;

    if (res != null && res > 0) {
      return `user with id ${id} deleted`;
    } else {
      return `user with id ${id} not found`;
    }
  }

  async replaceUser(id: string, user: UpdateUserDto): Promise<string> {
    const usr = await this.userRepo.findOne({ where: { id: id } });
    if (usr) {
      const res = (await this.userRepo.update(id, user)).affected;
      if (res != null && res > 0) {
        return `user with id ${id} is replaced`;
      } else {
        return `user with id ${id} failed to be replaced`;
      }
    } else {
      return `user with id ${id} not found`;
    }
  }

  async updateUser(id: string, user: UpdateUserDto): Promise<string> {
    const usr = await this.userRepo.findOne({ where: { id: id } });
    if (usr) {
      const res = (await this.userRepo.update(id, user)).affected;
      if (res != null && res > 0) {
        return `user with id ${id} is updated`;
      } else {
        return `user with id ${id} failed to be updated`;
      }
    } else {
      return `user with id ${id} not found`;
    }
  }
}
