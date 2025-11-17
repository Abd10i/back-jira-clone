import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { IssuesService } from './service/issues.service';
import { IssuesController } from './controllers/issues.controller';
import { Issue, IssueSchema } from './models/issue.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Issue.name, schema: IssueSchema }])
  ],
  controllers: [IssuesController],
  providers: [IssuesService],
  exports: [
    MongooseModule 
  ],
})
export class IssuesModule {}
