import {IsNotEmpty, IsString, IsOptional, isString } from 'class-validator';

export class CreateSpaceDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  key?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  manager?: string;

  @IsOptional()
  @IsString()
  managerRole?:string;
  
  @IsOptional()
  @IsString()
  status?: string;
}
