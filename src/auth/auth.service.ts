import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { SignupDto } from './dto/signup.dto';
import { EmployeeStatus, Role } from '@prisma/client';
import { JwtService } from '@nestjs/jwt';
import { generateEmployeeCode } from '../helper/code-generator';
import { parseDDMMYYYY } from 'src/helper/dateConversion';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  // ================= SIGN UP =================
  async signup(dto: SignupDto) {
    const existingUser = await this.prisma.employee.findUnique({
      where: { email: dto.email },
    });

    if (existingUser) {
      throw new BadRequestException('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    // Auto-generate employee code (EMP-01, EMP-02...)
    const employeeCode = await generateEmployeeCode(this.prisma);
    const joiningDate = parseDDMMYYYY(dto.joiningDate);
   
    const departmentId =
    dto.departmentId && dto.departmentId.trim() !== ''
      ? dto.departmentId
      : null;

  const designationId =
    dto.designationId && dto.designationId.trim() !== ''
      ? dto.designationId
      : null;

    const employee = await this.prisma.employee.create({
      data: {
        employeeCode,
        email: dto.email,
        password: hashedPassword,
        firstName: dto.firstName,
        lastName: dto.lastName ?? null, // optional
        phone: dto.phone,               // mandatory
        alternativePhone: dto.alternativePhone ?? null,
        role: dto.role ?? Role.EMPLOYEE,
        status: dto.status ?? EmployeeStatus.ACTIVE,
        joiningDate: new Date(joiningDate), // ISO safe
        departmentId,
        designationId
      },
    });

    return {
      message: 'Employee registered successfully',
      employeeId: employee.id,
      employeeCode: employee.employeeCode,
    };
  }

  // ================= LOGIN =================
  async login(email: string, password: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { email },
    });

    if (!employee) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (employee.status !== EmployeeStatus.ACTIVE) {
      throw new UnauthorizedException('Employee is inactive');
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      employee.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid password');
    }

    const payload = {
      sub: employee.id,
      email: employee.email,
      role: employee.role,
    };

    return {
      accessToken: await this.jwtService.signAsync(payload),
      message:"Login successfully",
      employee: {
        id: employee.id,
        employeeCode: employee.employeeCode,
        email: employee.email,
        firstName: employee.firstName,
        lastName: employee.lastName,
        role: employee.role,
      },
    };
  }
}
