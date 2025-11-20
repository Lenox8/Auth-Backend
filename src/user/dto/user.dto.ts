import {  IsEmail, IsDate, IsNotEmpty, IsString, IsISO8601 } from 'class-validator'

export class CreateUserDto{
    @IsNotEmpty()
    @IsString()
    name: string;

    @IsEmail()
    @IsNotEmpty()
    @IsString()
    email: string;

    @IsNotEmpty()
    @IsString()
    password: string;

}