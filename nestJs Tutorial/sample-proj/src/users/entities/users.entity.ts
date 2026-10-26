import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryColumn,
  UpdateDateColumn,
} from 'typeorm';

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
    length: 20,
  })
  password: string;

  @UpdateDateColumn()
  updateDate: Date;
  @CreateDateColumn()
  createDate: Date;
  @DeleteDateColumn()
  deleteDate: Date;
}
