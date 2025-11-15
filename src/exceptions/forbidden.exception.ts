import { ForbiddenException } from '@nestjs/common';

export class CustomForbiddenException extends ForbiddenException {
  constructor(message = 'Forbidden resource') {
    super(message);
  }
}
