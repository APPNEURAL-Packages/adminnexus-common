import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import {
  TENANT_HEADER,
  ORG_HEADER,
  REQUEST_ID_HEADER,
} from '../constants/common.constants';
import { RequestContext } from '../interfaces/request-context.interface';

@Injectable()
export class TenantGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();

    const tenantId =
      req.headers[TENANT_HEADER] ||
      req.headers[TENANT_HEADER.toLowerCase()] ||
      req.headers['tenantid'];

    if (!tenantId) {
      throw new UnauthorizedException({
        message: 'Tenant ID is required',
        code: 'TENANT_REQUIRED',
      });
    }

    const orgId =
      req.headers[ORG_HEADER] ||
      req.headers[ORG_HEADER.toLowerCase()] ||
      undefined;

    const requestId =
      req.headers[REQUEST_ID_HEADER] ||
      req.headers[REQUEST_ID_HEADER.toLowerCase()] ||
      req.headers['request-id'] ||
      req.id;

    const actorId =
      req.user?.id || req.headers['x-actor-id'] || req.headers['actor-id'];

    const ctx: RequestContext = {
      tenantId: String(tenantId),
      orgId: orgId ? String(orgId) : undefined,
      requestId: String(requestId || `req-${Date.now()}`),
      actorId: actorId ? String(actorId) : undefined,
      ip: req.ip,
      userAgent: req.headers['user-agent'],
    };

    // Attach context to request for downstream usage
    req.requestContext = ctx;

    return true;
  }
}
