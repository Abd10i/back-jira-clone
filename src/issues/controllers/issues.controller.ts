import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
  UseGuards,
  Request,
} from '@nestjs/common';
import { IssuesService } from '../service/issues.service';
import { CreateIssueDto } from '../dto/create-issue.dto';
import { UpdateIssueDto } from '../dto/update-issue.dto';
import { JwtAuthGuard } from '../../auth/jwt/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Role } from '../../common/enums/role.enum';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('issues')
export class IssuesController {
  constructor(private readonly issuesService: IssuesService) {}

  // 🟢 Employees can create issues (for themselves)
  // Managers/Admins can create for their team
  @Roles(Role.Employee, Role.Manager, Role.Admin)
  @Post()
  create(@Body() dto: CreateIssueDto, @Request() req) {
    const reporterId = req.user.userId; // 👈 Extracted automatically from JWT
    return this.issuesService.create(dto, reporterId);
  }

  // 🟡 Managers & Admins can view all issues
 @Roles(Role.Employee, Role.Manager, Role.Admin)
@Get()
findAll(@Request() req) {
  return this.issuesService.findAllForUser(req.user);
}


  // 🟢 All logged users can view individual issue (self or assigned)
  @Roles(Role.Employee, Role.Manager, Role.Admin)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.issuesService.findOne(id);
  }

  // 🟡 Managers/Admins can update, Employees only if reporter
  @Roles(Role.Employee, Role.Manager, Role.Admin)
  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateIssueDto, @Request() req) {
    const user = req.user;
    return this.issuesService.update(id, dto, user);
  }

  // 🔴 Only Admin can delete issues
  @Roles(Role.Admin)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.issuesService.remove(id);
  }
}
