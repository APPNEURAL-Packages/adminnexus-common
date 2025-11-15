import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { TENANT_HEADER } from '../constants';

export const Tenant = createParamDecorator((_, ctx: ExecutionContext) => {
  const request = ctx.switchToHttp().getRequest();
  return request.headers[TENANT_HEADER] || request.headers['tenant-id'];
});
