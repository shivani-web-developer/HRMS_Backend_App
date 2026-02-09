import { Role, EmployeeStatus } from '@prisma/client';
import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, Matches } from 'class-validator';

export class CreateEmployeeDto {

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  password: string;

  @IsNotEmpty()
  firstName: string;

  @IsOptional()
  lastName?: string;

  @IsNotEmpty()
  @IsString()
  phone: string;

  @IsOptional()
  @IsString()
  alternativePhone?: string;

  @IsEnum(Role)
  role: Role;

  @IsEnum(EmployeeStatus)
  status: EmployeeStatus;

  @Matches(/^\d{2}-\d{2}-\d{4}$/, {message: 'joiningDate must be in DD-MM-YYYY format'})
  @IsNotEmpty()
  joiningDate: string;

  @IsOptional()
  departmentId?: string;

  @IsOptional()
  designationId?: string;
}
