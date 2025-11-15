import { HttpStatus } from '@nestjs/common';
import { ApplicationException } from './application.exception';

export class ForbiddenException extends ApplicationException {
  constructor(message = 'Permission denied.') {
    super(message, HttpStatus.FORBIDDEN);
  }
}
