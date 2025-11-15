import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { TENANT_HEADER } from '../constants';

@Injectable()
export class TenantGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    return Boolean(req.headers[TENANT_HEADER] || req.headers['tenant-id']);
  }
}
