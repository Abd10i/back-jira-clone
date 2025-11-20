import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { Model } from 'mongoose';
import { getModelToken } from '@nestjs/mongoose';
import * as bcrypt from 'bcryptjs';

import { User } from '../users/models/user.schema';
import { Issue } from '../issues/models/issue.schema';
import { Space } from '../space/models/space.schema';
import { Employee } from '../employee/models/employee.schema';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);

  const userModel = app.get<Model<User>>(getModelToken(User.name));
  const employeeModel = app.get<Model<Employee>>(getModelToken(Employee.name));
  const spaceModel = app.get<Model<Space>>(getModelToken(Space.name));
  const issueModel = app.get<Model<Issue>>(getModelToken(Issue.name));

  // CLEAN DATABASE
  await userModel.deleteMany({});
  await employeeModel.deleteMany({});
  await spaceModel.deleteMany({});
  await issueModel.deleteMany({});

  // CREATE USERS
  const password = await bcrypt.hash('123456', 10);

  const adminUser = await userModel.create({
    fullName: 'Admin User',
    email: 'admin@example.com',
    password,
    role: 'admin',
  });

  const empUser = await userModel.create({
    fullName: 'Employee One',
    email: 'employee1@example.com',
    password,
    role: 'employee',
  });

  // MATCH USER → EMPLOYEE (REQUIRED)
  const adminEmp = await employeeModel.create({
    full_name: adminUser.fullName,
    user: adminUser._id,
  });

  const employeeEmp = await employeeModel.create({
    full_name: empUser.fullName,
    user: empUser._id,
  });

  // DEFAULT WORKSPACE
  const project = await spaceModel.create({
    name: 'Demo Project',
    description: 'This is a seeded project',
  });

  // CREATE ISSUES
  await issueModel.create([
    {
      title: 'Fix login bug',
      description: 'Auth fails when email contains uppercase letters',
      reporter: adminEmp._id,
      assignee: employeeEmp._id,
      project: project._id,
      status: 'todo',
      priority: 'medium',
    },
    {
      title: 'Improve dashboard UI',
      description: 'Fix spacing and align cards',
      reporter: employeeEmp._id,
      assignee: adminEmp._id,
      project: project._id,
      status: 'in_progress',
      priority: 'high',
    },
  ]);

  console.log('✅ Seed complete.');
  await app.close();
}

bootstrap();
