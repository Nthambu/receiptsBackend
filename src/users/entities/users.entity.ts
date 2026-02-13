import { Column, Entity } from "typeorm";
import { PrimaryGeneratedColumn } from "typeorm";
@Entity('register')
export class Users {
    @PrimaryGeneratedColumn()
    id:number;
@Column()
    email:string;
    @Column()
    username:string;
    @Column()
    password:string
}
