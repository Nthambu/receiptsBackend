import { Injectable, Delete, BadRequestException, ConflictException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrpt from 'bcrypt';
@Injectable()
export class UsersService {
constructor(
  //a repository is an object that:
// 1.  Open DB connection

// 2.Write SQL

// 3.Handle errors

// 4.Map rows → objects
//   Each repository:

// Knows the table structure

// Knows how to query it

// Knows how to save data
   @InjectRepository(User)
   private usersRepository:Repository<User>
){}
  create(createUserDto: CreateUserDto) {
    return 'This action adds a new user';
  }
   findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }
 async register(payload:any):Promise<User>{
  const {confirm_password,password,...rest}=payload;
  if(password !== confirm_password){
    throw new BadRequestException('passwords do not match!');
  }
  const emailExists = await this.usersRepository.findOne({where :{email:payload.email}});
  if(emailExists){
throw new ConflictException('Email already in use!');
  }
  const usernameExists =await this.usersRepository.findOne({
    where:{username:payload.username}
  });
  if(usernameExists){
    throw new ConflictException('username already taken!');

  }
  const hashedPassword = await bcrpt.hash(password,10)
  return this.usersRepository.save({...rest,password: hashedPassword,})
 }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
