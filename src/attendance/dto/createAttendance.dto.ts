import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

// create attendance dto
export class PunchInDto {
  @IsString()
  @IsNotEmpty()
  employeeId: string;

  // dd-mm-yyyy
  @IsString()
  date: string;

  // HH:mm
  @IsString()
  time: string;

  @MaxLength(500)
  @IsString()
  location: string;
}
