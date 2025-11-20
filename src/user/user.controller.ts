import {
  Body,
  Controller,
  Delete,
  Get,
  HttpException,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { CreateUserDto } from './dto/user.dto';
import { UserService } from './user.service';
import { updateUserDto } from './dto/update.user.dto';

@Controller('user')
export class UserController {
  constructor(private userService: UserService) {}

  @Post('createuser')
  @UsePipes(new ValidationPipe())
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.createUser(createUserDto);
  }

  @Get()
  getUsers() {
    return this.userService.getAllUsers();
  }


 @Get(':id')
 async getUserById(@Param('id') id: number){
    const encontrar = await this.userService.getUserById(id)

    if (!encontrar) throw new HttpException('User not found', HttpStatus.NOT_FOUND)
        return encontrar
 }

 @Delete(':id')
 async deleteUser(@Param('id') id: number){
    const deletar = await this.userService.deleteUserById(id)

    return { Message: `user ${deletar} was deleted successfully` }
 }

 @Patch('update/:id')
 async updateUser(@Param('id') id: number, @Body() updateUserDto: updateUserDto){
    const findId = await this.userService.updateUserInfo(id, updateUserDto)

    return {  Message: 'User information updated' }
 }

}
