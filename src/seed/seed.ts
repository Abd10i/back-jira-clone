import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { Model } from 'mongoose';
import { getModelToken } from '@nestjs/mongoose';
import * as bcrypt from 'bcryptjs';

import { User } from '../users/models/user.schema';
import { Issue } from '../issues/models/issue.schema';
import { Space } from '../space/models/space.schema';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);

  const userModel = app.get<Model<User>>(getModelToken(User.name));
  const spaceModel = app.get<Model<Space>>(getModelToken(Space.name));
  const issueModel = app.get<Model<Issue>>(getModelToken(Issue.name));

  // Clear previous data
  await userModel.deleteMany({});
  await spaceModel.deleteMany({});
  await issueModel.deleteMany({});

  // Create users
  const password = await bcrypt.hash('123456', 10);

  const admin = await userModel.create({
    fullName: 'Admin User',
    email: 'admin@example.com',
    password,
    role: 'admin',
  });

  const user = await userModel.create({
    fullName: 'Employee One',
    email: 'employee1@example.com',
    password,
    role: 'employee',
  });

  // Create sample project (space)
  const project = await spaceModel.create({
    name: 'Demo Project',
    description: 'This is a seeded project',
  });

  // Create issues
  await issueModel.create([
    {
      title: 'Fix login bug',
      description: 'Auth fails when email contains uppercase letters',
      reporter: admin._id,
      assignee: user._id,
      project: project._id,      // REQUIRED
      status: 'todo',            // MUST match enum
    },
    {
      title: 'Improve dashboard UI',
      description: 'Fix spacing and align cards',
      reporter: user._id,
      assignee: admin._id,
      project: project._id,
      status: 'in_progress',     // VALID enum
    },
  ]);

  console.log('✅ Seeding complete!');
  await app.close();
}

bootstrap();
