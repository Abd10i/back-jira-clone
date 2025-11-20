import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Employee } from '../models/employee.schema';
import { CreateEmployeeDto } from '../dto/create-employee.dto';
import { UpdateEmployeeDto } from '../dto/update-employee.dto';

@Injectable()
export class EmployeesService {
  constructor(
    @InjectModel(Employee.name)
    private employeeModel: Model<Employee>,
  ) {}

  // CREATE EMPLOYEE
  async create(dto: CreateEmployeeDto): Promise<Employee> {
    const employee = new this.employeeModel(dto);
    return employee.save();
  }

  // GET ALL EMPLOYEES
  async findAll(): Promise<Employee[]> {
    return this.employeeModel.find().exec();
  }

  // GET ONE EMPLOYEE
async findOne(id: string): Promise<Employee | null> {
  return this.employeeModel.findById(id);
}

async update(id: string, dto: UpdateEmployeeDto): Promise<Employee | null> {
  return this.employeeModel.findByIdAndUpdate(id, dto, { new: true });
}

async remove(id: string): Promise<Employee | null> {
  return this.employeeModel.findByIdAndDelete(id);
}

}
