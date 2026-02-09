import { Body, Controller, Delete, Get, HttpStatus, Param, Patch, Post, Put, Req } from '@nestjs/common';
import { CreateEmployeeDto } from './dto/createEmployee.dto';
import { EmployeeService } from './employee.service';
import { UpdateEmpDto } from './dto/editEmployee.dto';
import { apiResponse } from 'src/helper/apiResponseFormat';

@Controller('employee')
export class EmployeeController {
constructor(private readonly employee: EmployeeService){}

@Post()
async addEmployee(@Body() createEmpDto:CreateEmployeeDto){
const employee= await this.employee.createEmployee(createEmpDto);

 return apiResponse(201, 'Employee created successfully', employee);
}

@Get()
async getAllEmployee(){
 const data = await this.employee.getAllEMployee();
 return apiResponse(200, 'Employees fetched successfully', data);
}

@Get(':empId')
async getEmployeeByID(@Param('empId') empId:string){
 const data = await this.employee.getEmployeeById(empId);
    return apiResponse(200, 'Employees fetched successfully', data);
}

@Patch(':id')
  async updateEmployee(
    @Param('id') id: string,
    @Body() dto: UpdateEmpDto,
  ) {
    const data = await this.employee.update(id, dto);
    return apiResponse(200, 'Employee updated successfully', data);
  }

  @Delete(':id')
  async deleteEmployee(@Param('id') id: string) {
    await this.employee.deleteEmployee(id);
    return apiResponse(200, 'Employee deleted successfully');
  }
}
