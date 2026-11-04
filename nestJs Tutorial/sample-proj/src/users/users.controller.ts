import {
  Body,
  Controller,
  Get,
  Param,
  ParseBoolPipe,
  ParseFloatPipe,
  ParseIntPipe,
  Query,
  Post,
  DefaultValuePipe,
  Patch,
  UseInterceptors,
  UploadedFile,
  ParseFilePipe,
  MaxFileSizeValidator,
  FileTypeValidator,
  UploadedFiles,
  Res,
  Delete,
  Put,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service.js';
import { CreateUserDto } from './dtos/create-user.dto.js';
import { UpdateUserDto } from './dtos/update-user.dto.js';
import { GetParamDto } from './dtos/gertParam.dto.js';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { promises as fs } from 'fs';
import type { Response } from 'express';
import { Users } from './entities/users.entity.js';
import { JwtGuard } from '../auth/jwtGuard.guard.js';
import { RolesGuard } from '../auth/roles/roles/roles.guard.js';
import { Roles } from '../auth/roles/roles/roles.decorator.js';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @UseGuards(JwtGuard, RolesGuard)
  @Roles('faculty', 'admin')
  async getAllUsers(): Promise<Users[]> {
    return this.usersService.getAllUsers();
  }

  @Get('getUser/:id')
  async getUserById(@Param('id') id: string): Promise<Users | string> {
    return await this.usersService.getUserById(id);
  }

  @Get('getUserByName')
  getUserByName(
    @Query('isFootballer', new DefaultValuePipe(true), ParseBoolPipe)
    isFootballer: boolean,
  ) {
    console.log(typeof isFootballer);
    console.log(isFootballer);
    return { isFootballer };
  }

  @Post('create-user')
  async createUser(@Body() user: CreateUserDto): Promise<Users> {
    return await this.usersService.createUser(user);
  }

  @Delete('deleteUser/:id')
  async deleteUserById(@Param('id') id: string) {
    return this.usersService.deleteUserById(id);
  }

  @Delete('deleteUser/soft/:id')
  async deleteUserByIdSoft(@Param('id') id: string) {
    return this.usersService.deleteUserByIdSoft(id);
  }

  @Put('replaceUser/:id')
  async replaceUser(
    @Body() user: UpdateUserDto,
    @Param('id') id: string,
  ): Promise<string> {
    return this.usersService.replaceUser(id, user);
  }

  @Patch('updateUser/:id')
  async updateUserPartially(
    @Body() user: UpdateUserDto,
    @Param('id') id: string,
  ): Promise<string> {
    return await this.usersService.updateUser(id, user);
  }

  @Post('upload-profile-pic')
  @UseInterceptors(
    FileInterceptor('file', {
      // storage: diskStorage({
      //   destination: './uploads',
      //   filename: (req, file, cb) => {
      //     const fileName = Date.now() + file.originalname;
      //     cb(null, fileName);
      //   },
      // }),
    }),
  )
  async uploadProfilePic(
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({
            maxSize: 1024 * 1024 * 2,
          }),

          new FileTypeValidator({
            fileType: /image\/jpeg/,
          }),
        ],
      }),
    )
    file: Express.Multer.File,
  ) {
    const fileName = Date.now() + file.originalname;
    const path = `./uploads/${fileName}`;
    await fs.writeFile(path, file.buffer);

    console.log(file.originalname);
    console.log(file.mimetype);
    console.log(file.size);
  }

  @Get('file-download/download/download')
  fileDownload(@Query('fileName') fileName: string, @Res() res: Response) {
    res.sendFile(fileName, { root: './uploads' });
  }
}
