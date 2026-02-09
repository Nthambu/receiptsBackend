import { 
  IsEmail,
  IsNotEmpty,
  MinLength
} from 'class-validator';
export class CreateUserDto {
    @IsNotEmpty()
    username:string;
    @IsNotEmpty()
    fullname:string;
    @MinLength(6)
    confirm_password:string;
    @MinLength(6)
    password:string;
    @IsEmail()
    email:string
}
