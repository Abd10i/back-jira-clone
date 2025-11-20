import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Space } from '../models/space.schema';

@Injectable()
export class SpaceService {
  constructor(
    @InjectModel(Space.name) private spaceModel: Model<Space>
  ) {}

  async ensureDefaultSpace(): Promise<Space> {
    let space = await this.spaceModel.findOne();

    if (!space) {
      space = await this.spaceModel.create({
        name: "Demo Project",
        description: "This is the default workspace",
      });
    }

    return space;
  }

  async findOneDefault(): Promise<Space> {
    return this.ensureDefaultSpace();
  }

  async findAll(): Promise<Space[]> {
    return this.spaceModel.find();
  }
}
