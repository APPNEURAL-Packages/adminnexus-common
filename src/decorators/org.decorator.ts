import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { ORG_HEADER } from '../constants';

export const Org = createParamDecorator((_, ctx: ExecutionContext) => {
  const request = ctx.switchToHttp().getRequest();
  return request.headers[ORG_HEADER] || request.headers['org-id'];
});
