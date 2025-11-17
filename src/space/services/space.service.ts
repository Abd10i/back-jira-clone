import { 
  ForbiddenException, 
  NotFoundException, 
  Injectable 
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Space } from '../models/space.schema';
import { CreateSpaceDto } from '../dto/create-space.dto';

@Injectable()
export class SpaceService {
  constructor(@InjectModel(Space.name) private spaceModel: Model<Space>) {}

  // ADMIN (3) > MANAGER (2) > EMPLOYEE (1)
  async create(dto: CreateSpaceDto, user: any): Promise<Space> {
    if (user.role === 'employee') {
      throw new ForbiddenException('Employees cannot create spaces');
    }

    // Manager cannot assign admin as space owner
    if (user.role === 'manager' && dto.managerRole === 'admin') {
      throw new ForbiddenException('Manager cannot assign admin as space manager');
    }

    return this.spaceModel.create({
      ...dto,
      createdBy: user.userId,
    });
  }

  async findAll(): Promise<Space[]> {
    return this.spaceModel.find().populate('manager', 'name email');
  }

  async findOne(id: string): Promise<Space> {
    const space = await this.spaceModel
      .findById(id)
      .populate('manager', 'name email');

    if (!space) throw new NotFoundException('Space not found');
    return space;
  }

  async update(id: string, dto: any, user: any) {
    const space = await this.spaceModel.findById(id);
    if (!space) throw new NotFoundException('Space not found');

    // Manager can update only their own spaces
    if (user.role === 'manager' && space.createdBy.toString() !== user.userId) {
      throw new ForbiddenException('Managers can update only their own spaces');
    }

    return this.spaceModel.findByIdAndUpdate(id, dto, { new: true });
  }

  async delete(id: string) {
    const deleted = await this.spaceModel.findByIdAndDelete(id);
    if (!deleted) throw new NotFoundException('Space not found');
    return { message: 'Space deleted successfully' };
  }
}
