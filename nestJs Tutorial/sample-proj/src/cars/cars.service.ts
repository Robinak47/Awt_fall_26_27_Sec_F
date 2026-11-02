import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Cars } from './entities/car.entity.js';
import { Repository } from 'typeorm';
import { UsersService } from '../users/users.service.js';
import { CreateCarDto } from './dtos/create-car.dto.js';
import { Users } from '../users/entities/users.entity.js';

@Injectable()
export class CarsService {
  constructor(
    @InjectRepository(Cars) private readonly carsRepo: Repository<Cars>,
    private readonly usersService: UsersService,
  ) {}

  async createCar(car: CreateCarDto): Promise<Cars | string> {
    try {
      const usr = await this.usersService.getUserById(car.userId);
      if (usr != null && typeof usr != 'string') {
        const cr = await this.carsRepo.create({
          ...car,
          user: usr as Users,
        });
        return await this.carsRepo.save(cr);
      } else {
        return `user with id ${car.userId} not found`;
      }
    } catch {
      throw new BadRequestException('Car Creation Failed');
    }
  }
}
