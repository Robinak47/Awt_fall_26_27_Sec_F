import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  OneToMany,
  OneToOne,
  PrimaryColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Passports } from '../../passports/entities/passports.entity.js';
import type { Relation } from 'typeorm';
import { Cars } from '../../cars/entities/car.entity.js';

@Entity('users')
export class Users {
  @PrimaryColumn({
    type: 'varchar',
    length: 10,
  })
  id: string;
  @Column({
    name: 'userName',
    type: 'varchar',
    length: 30,
    nullable: true,
    default: 'meow',
  })
  name: string;

  @Column({
    name: 'userAge',
    type: 'int',
  })
  age: number;
  @Column({
    name: 'userEmail',
    type: 'varchar',
    unique: true,
  })
  email: string;
  @Column({
    name: 'userGender',
    type: 'varchar',
    length: 10,
  })
  gender: string;

  @Column({
    name: 'userAddress',
    type: 'varchar',
    length: 1000,
  })
  address: string;
  @Column()
  isBangladeshi: boolean;
  @Column({
    name: 'pass',
    type: 'varchar',
    length: 1000,
  })
  password: string;

  @Column()
  role: string;

  @OneToOne(() => Passports, (passport) => passport.user)
  passport: Relation<Passports>;

  @OneToMany(() => Cars, (cars) => cars.user)
  cars: Relation<Cars>[];

  @UpdateDateColumn()
  updateDate: Date;
  @CreateDateColumn()
  createDate: Date;
  @DeleteDateColumn()
  deleteDate: Date;
}
