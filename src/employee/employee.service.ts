import { Injectable, NotFoundException, Param } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { CreateEmployeeDto } from './dto/createEmployee.dto';
import { UpdateEmpDto } from './dto/editEmployee.dto';
import { generateEmployeeCode } from 'src/helper/code-generator';
import * as bcrypt from 'bcrypt';
import { parseDDMMYYYY } from 'src/helper/dateConversion';

@Injectable()
export class EmployeeService {

   constructor(private prisma: PrismaService){};

    async getAllEMployee(){
     const emp= this.prisma.employee.findMany({
      include: {
        department: true,
        designation: true,
      },
      orderBy: { createdAt: 'desc' },
    });
   return emp;
      }

   async getEmployeeById(id:string){
     const employee = await this.prisma.employee.findUnique({
      where: { id },
      include: {
        department: true,
        designation: true,
      },
    });

    if (!employee) throw new NotFoundException('Employee not found');
    return employee;
      }

    async createEmployee(dto: CreateEmployeeDto){
       const employeeCode= await generateEmployeeCode(this.prisma);
       const hashedPassword= await bcrypt.hash(dto.password, 10)
       const joiningDate = parseDDMMYYYY(dto.joiningDate);
      
       const departmentId =
          dto.departmentId && dto.departmentId.trim() !== ''
          ? dto.departmentId
          : null;

      const designationId =
      dto.designationId && dto.designationId.trim() !== ''
      ? dto.designationId
      : null;

      const response= await this.prisma.employee.create({
      data:{
        employeeCode,
        email: dto.email,
        password: hashedPassword,
        firstName: dto.firstName,
        lastName: dto.lastName || null,
        phone: dto.phone ,
        alternativePhone: dto.alternativePhone || null,
        role: dto.role,
        status: dto.status,
        joiningDate: new Date(joiningDate),
        departmentId,
        designationId
       }
       })

       return response;
      }

  async update(id: string, dto: UpdateEmpDto) {
   const { joiningDate,password, ...safeData } = dto as any;
   const employee = await this.prisma.employee.findUnique({
      where: { id },
   })

   if(!employee)  throw new NotFoundException('Employee is not found')
   if (password) {
      safeData.password = await bcrypt.hash(password, 10);
    }
   return this.prisma.employee.update({
    where: { id },
    data: safeData, // joiningDate is skipped
  });
  }

   async deleteEmployee(id: string) {
      const employee = await this.prisma.employee.findUnique({
      where: { id },
      })
    if(!employee)  throw new NotFoundException('Employee is not found')

    return this.prisma.employee.delete({
      where: { id },
    });
     }
}


