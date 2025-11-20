import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Issue } from '../models/issue.schema';
import { CreateIssueDto } from '../dto/create-issue.dto';
import { UpdateIssueDto } from '../dto/update-issue.dto';
import { Employee } from '../../employee/models/employee.schema';
import { Space } from '../../space/models/space.schema';
import { SpaceService } from '../../space/services/space.service';

@Injectable()
export class IssuesService {
  constructor(
    @InjectModel(Issue.name) private issueModel: Model<Issue>,
    @InjectModel(Employee.name) private employeeModel: Model<Employee>,
    private readonly spaceService: SpaceService
  ) {}

  async create(dto: CreateIssueDto, reporterUserId: string): Promise<Issue> {
    const reporter = await this.employeeModel.findOne({ user: reporterUserId });
    if (!reporter) throw new NotFoundException('Reporter employee not found');

    // Automatically get the main workspace
    const defaultSpace = await this.spaceService.ensureDefaultSpace();

    const issue = new this.issueModel({
      ...dto,
      reporter: reporter._id,
      project: defaultSpace._id, // ← always attach same space
    });

    return issue.save();
  }

  async findAll(): Promise<Issue[]> {
    const defaultSpace = await this.spaceService.ensureDefaultSpace();

    return this.issueModel
      .find({ project: defaultSpace._id }) // ← ONLY default space issues
      .populate('reporter')
      .populate('assignee')
      .populate('project');
  }

  async findOne(id: string): Promise<Issue> {
    const issue = await this.issueModel
      .findById(id)
      .populate('reporter')
      .populate('assignee')
      .populate('project');

    if (!issue) throw new NotFoundException('Issue not found');
    return issue;
  }

  async update(id: string, dto: UpdateIssueDto, user: any): Promise<Issue | null> {
    const issue = await this.issueModel.findById(id);
    if (!issue) throw new NotFoundException("Issue not found");

    if (user.role === "employee" && issue.reporter.toString() !== user.userId) {
      throw new ForbiddenException("You can only edit your own issues");
    }

    return this.issueModel.findByIdAndUpdate(id, dto, { new: true });
  }

  async remove(id: string) {
    const issue = await this.issueModel.findByIdAndDelete(id);
    if (!issue) throw new NotFoundException('Issue not found');
    return issue;
  }

  async findAllForUser(user: any): Promise<Issue[]> {
  const defaultSpace = await this.spaceService.ensureDefaultSpace();

  if (user.role === "admin" || user.role === "manager") {
    return this.issueModel.find({ project: defaultSpace._id });
  }

  return this.issueModel.find({
    project: defaultSpace._id,
    $or: [
      { reporter: user.userId },
      { assignee: user.userId }
    ]
  });
}


}

