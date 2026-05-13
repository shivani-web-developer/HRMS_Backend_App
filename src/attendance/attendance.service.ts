import { BadRequestException, Injectable, NotFoundException, Post } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { PunchInDto } from './dto/createAttendance.dto';
import { parseDDMMYYYY } from './attendance.utils';
import { buildDateTime, calculateStatus, calculateWorkingHours, calculateWorkingType } from './attendance.utils';
import { PunchOutDto } from './dto/updateAttend.dto';
import { DateRangeDto } from './dto/dateRange.dto';

@Injectable()
export class AttendanceService {
  constructor(private prisma: PrismaService) {}
  
async punchIn(dto: PunchInDto) {
    const punchDate = parseDDMMYYYY(dto.date);

    const employee = await this.prisma.employee.findUnique({
      where: { id: dto.employeeId },
    });
    if (!employee) throw new NotFoundException('Employee not found');

    // Duplicate check
    const alreadyMarked = await this.prisma.attendance.findFirst({
      where: { employeeId: dto.employeeId, punchDate },
    });
    if (alreadyMarked)
      throw new BadRequestException('Attendance already marked for this date');

    const punchIn = buildDateTime(dto.date, dto.time);
    const status = calculateStatus(punchIn);
    
    return this.prisma.attendance.create({
      data: {
        employeeId: dto.employeeId,
        punchDate,
        punchIn,
        punchInLocation: dto.location,
        status,
      },
    });
  }

  /** Punch Out */
  async punchOut(dto: PunchOutDto) {
    const attendance = await this.prisma.attendance.findUnique({
      where: { id: dto.attendanceId },
    });
    if (!attendance || !attendance.punchIn)
      throw new BadRequestException('Punch-in not found');

    if (attendance.punchOut) throw new BadRequestException('Already punched out');

    const punchOut = buildDateTime(dto.date, dto.time);
    if (punchOut <= attendance.punchIn)
      throw new BadRequestException('Invalid punch-out time');

    const workingHours = calculateWorkingHours(attendance.punchIn, punchOut);
    const workingType = calculateWorkingType(workingHours);

    return this.prisma.attendance.update({
      where: { id: dto.attendanceId },
      data: {
        punchOut,
        punchOutLocation: dto.location,
        workingHours,
        workingType,
      },
    });
  }

 // Get all employee attendance between dates
async getAllAttendanceBetweenDates(fromDate: string, toDate: string) {
  const from = parseDDMMYYYY(fromDate);
  const to = parseDDMMYYYY(toDate);
  to.setHours(23, 59, 59, 999);

  // Fetch all employees
  const employees = await this.prisma.employee.findMany({
    include: {
      designation: { select: { name: true } },
      department: { select: { name: true } },
      attendances: {
        where: {
          punchDate: {
            gte: from,
            lte: to,
          },
        },
        orderBy: { punchDate: 'desc' },
      },
    },
  });

  // Map employee data
  return employees.map(emp => ({
    employeeId: emp.id,
    employeeCode: emp.employeeCode,
    name: `${emp.firstName} ${emp.lastName ?? ''}`,
    designation: emp.designation?.name ?? null,
    department: emp.department?.name ?? null,
    attendances: emp.attendances.map(att => ({
      id: att.id,
      date: att.punchDate,
      status: att.status,
      punchIn: att.punchIn,
      punchOut: att.punchOut,
      workingHours: att.workingHours,
      workingType: att.workingType,
    })),
  }));
}


async getAttendanceByEmployeeId(
  employeeId: string,
  fromDate: string,
  toDate: string,
) {
  const from = parseDDMMYYYY(fromDate);
  const to = parseDDMMYYYY(toDate);

  const attendances = await this.prisma.attendance.findMany({
    where: {
      employeeId,
      punchDate: {
        gte: from,
        lte: to,
      },
    },
    orderBy: { punchDate: 'desc' },
  });

  return {
    statusCode: 200,
    message: 'Employee attendance fetched successfully',
    data: attendances,
  };
}

  // Delete attendance of particular employee
  async deleteAttendance(attendanceId: string) {
    const attendance = await this.prisma.attendance.findUnique({
      where: { id: attendanceId },
    });

    if (!attendance) {
      throw new NotFoundException('Attendance not found');
    }

    await this.prisma.attendance.delete({
      where: { id: attendanceId },
    });

    return {
      statusCode: 200,
      message: 'Attendance deleted successfully',
    };
  }
}
