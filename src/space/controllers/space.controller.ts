import { Controller, Get, UseGuards } from '@nestjs/common';
import { SpaceService } from '../services/space.service';
import { JwtAuthGuard } from '../../auth/jwt/jwt-auth.guard';

@Controller('spaces')
export class SpaceController {
  constructor(private readonly spaceService: SpaceService) {}

  // Anyone logged in can access the default space
  @UseGuards(JwtAuthGuard)
  @Get('default')
  async getDefaultSpace() {
    return this.spaceService.ensureDefaultSpace();
  }

  // Admin & Manager can list all spaces
  @UseGuards(JwtAuthGuard)
  @Get()
  async findAll() {
    return this.spaceService.findAll();
  }
}
