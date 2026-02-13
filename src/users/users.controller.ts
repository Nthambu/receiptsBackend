import { Controller, Get, Post, Body, Patch, Param, Delete, Header, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUsersDto } from './dto/create-users.dto';
import { UpdateUsersDto } from './dto/update-users.dto';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from 'src/auth/auth.service';


@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService,private authService:AuthService) {}

  @Post('register')
  async create(@Body() body: CreateUsersDto) {
   const user= await this.usersService.create(body);
    const token = await this.authService.generateToken(user);
  return {
    msg:'registration was successful',
     user,
     ...token,
  }
}

  @Get()
  @UseGuards(AuthGuard())
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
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
