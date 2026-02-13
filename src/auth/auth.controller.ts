import { AuthGuard } from '@nestjs/passport';
import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUsersDto } from 'src/users/dto/create-users.dto';
import { UsersService } from 'src/users/users.service';

@Controller('auth')
export class AuthController {
      constructor(
    private readonly authService: AuthService,
    private readonly usersService: UsersService,
  ) {}
//@UseGuards(AuthGuard('jwt'))
    @Post('register')
  async register(@Body() body: CreateUsersDto) {
    const user = await this.usersService.create(body);
    return this.authService.generateToken(user);
  }
}
