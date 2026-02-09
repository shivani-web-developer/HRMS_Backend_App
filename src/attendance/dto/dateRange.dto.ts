import { IsNotEmpty, IsString } from 'class-validator';

export class DateRangeDto {
  @IsString()
  @IsNotEmpty()
  fromDate: string; // dd-mm-yyyy

  @IsString()
  @IsNotEmpty()
  toDate: string; // dd-mm-yyyy
}
