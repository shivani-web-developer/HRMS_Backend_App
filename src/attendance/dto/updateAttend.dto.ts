import { IsNotEmpty, IsString } from 'class-validator';

// update attendance
export class PunchOutDto {
  @IsString()
  @IsNotEmpty()
  attendanceId: string;
   
  @IsNotEmpty()
  @IsString()
  date: string
  
  // HH:mm
  @IsString()
  time: string;

  @IsString()
  location: string;
}
