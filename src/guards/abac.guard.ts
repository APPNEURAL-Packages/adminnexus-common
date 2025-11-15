import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PERMISSIONS_KEY } from '../decorators';
import { CustomForbiddenException } from '../exceptions';

@Injectable()
export class AbacGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const permissions =
      this.reflector.getAllAndOverride<string[]>(PERMISSIONS_KEY, [
        context.getHandler(),
        context.getClass(),
      ]) ?? [];

    if (!permissions.length) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();
    if (!user?.permissions) {
      throw new CustomForbiddenException('User permissions missing.');
    }

    const allowed = permissions.every((permission) =>
      user.permissions.includes(permission),
    );
    if (!allowed) {
      throw new CustomForbiddenException('Insufficient permission scope.');
    }

    return true;
  }
}
