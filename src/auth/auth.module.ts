import { Module, forwardRef } from '@nestjs/common';
import { AuthService } from './auth.service';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { UsersModule } from 'src/users/users.module';
import { AuthController } from './auth.controller';
import { JwtStrategy } from 'src/jwt.strategy';

@Module({
  imports: [
    // Configure Passport with a default strategy for AuthGuard()
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      secretOrPrivateKey: 'secretKey',
      signOptions: {
        expiresIn: 3600,
      },
    }),
    // Use forwardRef to avoid circular dependency with UsersModule
    forwardRef(() => UsersModule),
  ],
  providers: [AuthService, JwtStrategy],
  controllers: [AuthController],
  // Export AuthService (and PassportModule) so other modules (e.g. UsersModule) can use them
  exports: [AuthService, PassportModule],
})
export class AuthModule { }
