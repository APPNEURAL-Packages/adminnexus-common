import { Injectable } from '@nestjs/common';
import { CommonLoggerService } from '../logger/common-logger.service';
import { RequestContext } from '../interfaces/request-context.interface';

@Injectable()
export class BaseService {
  protected context?: RequestContext;

  constructor(protected readonly logger: CommonLoggerService) {}

  setContext(context: RequestContext) {
    this.context = context;
  }

  protected log(message: any) {
    this.logger.log(message, this.constructor.name);
  }

  protected error(message: any, trace?: string) {
    this.logger.error(message, trace, this.constructor.name);
  }
}
