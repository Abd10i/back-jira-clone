import { 
  Body, Controller, Delete, Get, Param, Patch, Post, 
  Request, UseGuards 
} from '@nestjs/common';
import { SpaceService } from '../services/space.service';
import { CreateSpaceDto } from '../dto/create-space.dto';
import { JwtAuthGuard } from '../../auth/jwt/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Role } from '../../common/enums/role.enum';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('space')
export class SpaceController {
  constructor(private readonly spaceService: SpaceService) {}

  // Admin + Manager only
  @Roles(Role.Admin, Role.Manager)
  @Post()
  create(@Body() dto: CreateSpaceDto, @Request() req) {
    return this.spaceService.create(dto, req.user); // <-- FIXED
  }

  // Admin + Manager can see all spaces
  @Roles(Role.Admin, Role.Manager)
  @Get()
  findAll() {
    return this.spaceService.findAll();
  }

  // Everyone logged in can see 1 space
  @Roles(Role.Employee, Role.Manager, Role.Admin)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.spaceService.findOne(id);
  }

  // Manager updates only own spaces, Admin updates all
  @Roles(Role.Admin, Role.Manager)
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: Partial<CreateSpaceDto>, @Request() req) {
    return this.spaceService.update(id, dto, req.user);
  }

  // Only admin can delete
  @Roles(Role.Admin)
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.spaceService.delete(id);
  }
}
