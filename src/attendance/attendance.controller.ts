import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { PunchInDto } from './dto/createAttendance.dto';
import { apiResponse } from 'src/helper/apiResponseFormat';
import { PunchOutDto } from './dto/updateAttend.dto';
import { DateRangeDto } from './dto/dateRange.dto';

@Controller('attendance')
export class AttendanceController {
    constructor(private readonly attendance: AttendanceService) {}

    @Post('punchIn')
    async createAttendance(@Body() dto: PunchInDto){
     const attendance=await this.attendance.punchIn(dto)
     return apiResponse(201, 'Attendance create successfully', attendance);     
    }

    @Post('punchOut')
    async updateAttendance(@Body() dto:PunchOutDto){
    const data=await this.attendance.punchOut(dto)
    return apiResponse(200, "Punch out successfully", data)
    }

  //ADMIN: View all employee attendance
  @Get()
  async getAllAttendanceBetweenDates(
    @Query() query: DateRangeDto,
  ) {
   const data= await this.attendance.getAllAttendanceBetweenDates(
      query.fromDate,
      query.toDate,
    );

    return data;
  }
  
  @Get(':employeeId')
  async getAttendanceByEmployee(
  @Param('employeeId') employeeId: string,
  @Query('fromDate') fromDate: string,
  @Query('toDate') toDate: string,
) {
  return this.attendance.getAttendanceByEmployeeId(
    employeeId,
    fromDate,
    toDate,
  );
}

  // Delete attendance
  @Delete(':attendanceId')
  async deleteAttendance(@Param('attendanceId') attendanceId: string,) {
   const deleteAtt= await this.attendance.deleteAttendance(attendanceId);
    return apiResponse(200, 'Attendance delete successfully', deleteAtt)
  }

}
