import { PartialType, OmitType } from '@nestjs/mapped-types';
import { CreateEmployeeDto } from './createEmployee.dto';

export class UpdateEmpDto extends PartialType(
  OmitType(CreateEmployeeDto, ['joiningDate'] as const),
) {}
