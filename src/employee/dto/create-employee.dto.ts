import { IsEmail, IsNotEmpty, IsOptional, IsString, IsEnum } from 'class-validator';

export class CreateEmployeeDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsEnum(['employee', 'manager', 'admin'])
  role?: string;

  @IsNotEmpty()
  @IsString()
  user: string;  
}
