import { AttendanceStatus, WorkingType } from '@prisma/client';
import { IsEnum, IsString, IsOptional, IsNumber } from 'class-validator';

export class MarkAttendanceDto {
  @IsString()
  employeeId: string;

  // dd-mm-yyyy
  @IsString()
  date: string;

  @IsEnum(AttendanceStatus)
  status: AttendanceStatus;

  @IsEnum(WorkingType)
  @IsOptional()
  workingType?: WorkingType;

  @IsNumber()
  @IsOptional()
  workingHours?: number;
}
