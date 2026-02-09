import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
/*forFeature() Method define which repository are registered in the current scope
with that in place,we can inject UserRepository  into the UserService using the @injectRepository decorator
TypeORM supports the repository design pattern, so each entity has its own repository. 
These repositories can be obtained from the database data source.*/
@Module({
  // this Module asks for User Repository using forFeature method
  imports:[TypeOrmModule.forFeature([User])],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
