import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
// You are telling TypeORM:
// “This class represents the users table.”
// TypeORM then creates:

// Repository<User>


// Automatically.
@Entity('users-data')
export class User {
    @PrimaryGeneratedColumn()
    id:number
@Column()
    fullname:string;
    @Column()
    email:string;
@Column({unique:true})
    password:string;
@Column({unique:true})
  username: string;
  @Column({default:true})
  isActive: boolean;
}
// Why DB-level uniqueness matters

// Prevents race conditions

// Protects data integrity

// Backend logic alone is NOT enough