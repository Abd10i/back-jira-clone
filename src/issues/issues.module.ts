// src/issues/issues.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { IssuesService } from './service/issues.service';
import { IssuesController } from './controllers/issues.controller';

import { Issue, IssueSchema } from './models/issue.schema';

import { SpaceModule } from 'src/space/space.module';
// 👇 Import Employee model
import { Employee, EmployeeSchema } from '../employee/models/employee.schema';

@Module({
  imports: [
    // Load Issue + Employee models so IssuesService can inject them
    MongooseModule.forFeature([
      { name: Issue.name, schema: IssueSchema },
      { name: Employee.name, schema: EmployeeSchema },
    ]),
    SpaceModule,
  ],

  controllers: [IssuesController],
  providers: [IssuesService],

  exports: [
    MongooseModule,
    IssuesService,
  ],
})
export class IssuesModule {}
