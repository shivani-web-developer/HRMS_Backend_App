import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from 'prisma/prisma.module';
import { EmployeeController } from './employee/employee.controller';
import { EmployeeService } from './employee/employee.service';
import { EmployeeModule } from './employee/employee.module';
import { AttendanceService } from './attendance/attendance.service';
import { AttendanceController } from './attendance/attendance.controller';
import { AttendanceModule } from './attendance/attendance.module';

@Module({
  imports: [AuthModule, PrismaModule, EmployeeModule, AttendanceModule],
  controllers: [AppController, EmployeeController, AttendanceController],
  providers: [AppService, EmployeeService, AttendanceService],
})
export class AppModule {}
