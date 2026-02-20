import { Controller, Get, Post, Body, Patch, Param, Delete, Header, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUsersDto, LoginDTO } from './dto/create-users.dto';
import { UpdateUsersDto } from './dto/update-users.dto';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from 'src/auth/auth.service';


@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService,private authService:AuthService) {}

  @Get()
  @UseGuards(AuthGuard())
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  findOne(@Param('id') id:number) {
    return this.usersService.findUser(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAuthDto: UpdateUsersDto) {
    return this.usersService.update(+id, updateAuthDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }
}
