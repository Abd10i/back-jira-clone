import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Issue } from '../models/issue.schema';
import { CreateIssueDto } from '../dto/create-issue.dto';
import { UpdateIssueDto } from '../dto/update-issue.dto';

@Injectable()
export class IssuesService {
  constructor(@InjectModel(Issue.name) private issueModel: Model<Issue>) {}

  async create(dto: CreateIssueDto, reporterId: string): Promise<Issue> {
    const issue = new this.issueModel({ ...dto, reporter: reporterId });
    return issue.save();
  }

  async findAll(): Promise<Issue[]> {
    return this.issueModel.find().populate('reporter assignee project');
  }

 async findOne(id: string): Promise<Issue | null> {
  return this.issueModel.findById(id).populate('reporter assignee project');
}

async update(id: string, dto: UpdateIssueDto, user: any): Promise<Issue | null> {
  const issue = await this.issueModel.findById(id);
  if (!issue) throw new NotFoundException('Issue not found');

  // 🧠 Employees can only update their own issues
  if (user.role === 'employee' && issue.reporter.toString() !== user.userId) {
    throw new ForbiddenException('You can only edit your own issues');
  }

  return this.issueModel.findByIdAndUpdate(id, dto, { new: true });
}


async remove(id: string): Promise<Issue | null> {
  return this.issueModel.findByIdAndDelete(id);
}

}
