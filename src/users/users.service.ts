
import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Users } from './entities/users.entity';
import { Repository } from 'typeorm';
import { CreateUsersDto } from './dto/create-users.dto';
import { UpdateUsersDto } from './dto/update-users.dto';
import * as bcrypt from 'bcrypt';
import { reportUnhandledError } from 'rxjs/internal/util/reportUnhandledError';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private userRepository: Repository<Users>) { }

  async create(payload: CreateUsersDto) {
    try {
      // Check if user with email already exists
      const existingUser = await this.userRepository.findOne({
        where: { email: payload.email }
      });

      if (existingUser) {
        throw new ConflictException('User with this email already exists');
      }

      // Hash the password before saving
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(payload.password, saltRounds);

      // Create user object with hashed password
      const userToSave = {
        ...payload,
        password: hashedPassword
      };

      // Save user to database using repository
      const user = await this.userRepository.save(userToSave);

      // Remove password from response for security
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    }
    catch (err) {
      console.error(err);
      throw err;
    }
  }
async findUser(id:number){
 const userFound =await this.userRepository.findOne({where:{id}});
 if(!userFound){
  return null;
 }else{
  const {password,...userWithoutPassword}=userFound;
  return (userWithoutPassword)
 }
}
  findAll() {
    return this.userRepository.find();
  }

  async findOne(userName: string, userPassword?: string) {
    const userFound = await this.userRepository.findOne({ where: { username: userName } });

    if (!userFound || !userPassword) {
      return null;
    }

    // Compare the provided password with the hashed password
    const isPasswordValid = await bcrypt.compare(userPassword, userFound.password);

    if (isPasswordValid) {
      // Remove password from response for security
      const { password, ...userWithoutPassword } = userFound;
      return userWithoutPassword;
    } else {
      return null;
    }
  }

  update(id: number, updateUsersDto: UpdateUsersDto) {
    return `This action updates a #${id} auth`;
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}
