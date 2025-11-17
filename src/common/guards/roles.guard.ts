import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { Role } from '../enums/role.enum';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredRoles) {
      return true; // no @Roles decorator → open route
    }

    const { user } = context.switchToHttp().getRequest();

    if (!user || !user.role) {
      throw new ForbiddenException('User not found or role missing');
    }

    // 🧠 Role hierarchy logic
    const hierarchy = {
      [Role.Admin]: 3,
      [Role.Manager]: 2,
      [Role.Employee]: 1,
    };

    const userLevel = hierarchy[user.role];
    const minRequired = Math.min(...requiredRoles.map((r) => hierarchy[r]));

    if (userLevel >= minRequired) {
      return true;
    }

    throw new ForbiddenException('You do not have permission for this action');
  }
}
