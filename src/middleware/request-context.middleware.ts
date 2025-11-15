import { Injectable, NestMiddleware } from '@nestjs/common';
import { generateId } from '../utils/uuid.util';
import { ORG_HEADER, REQUEST_ID_HEADER, TENANT_HEADER } from '../constants';

@Injectable()
export class RequestContextMiddleware implements NestMiddleware {
  use(req: any, _res: any, next: () => void) {
    const requestId = req.headers[REQUEST_ID_HEADER] || generateId();

    req.headers[REQUEST_ID_HEADER] = requestId;
    req.context = {
      requestId,
      tenantId: req.headers[TENANT_HEADER],
      orgId: req.headers[ORG_HEADER],
    };

    next();
  }
}
