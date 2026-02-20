import { AuthGuard } from '@nestjs/passport';
import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUsersDto, LoginDTO } from 'src/users/dto/create-users.dto';
import { UsersService } from 'src/users/users.service';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly usersService: UsersService,
  ) { }

  @Post('register')
  async register(@Body() body: CreateUsersDto) {
    const user = await this.usersService.create(body);
    return this.authService.generateToken(user);
  }

  @Post('login')
  async login(@Body() body: LoginDTO) {
    const userFound = await this.usersService.findOne(body.username, body.password);
    if (userFound) {
      return this.authService.generateToken(userFound);
    }
    return { message: 'Invalid credentials' };
  }
}
