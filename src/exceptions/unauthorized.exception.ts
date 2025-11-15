import { HttpStatus } from '@nestjs/common';
import { ApplicationException } from './application.exception';

export class UnauthorizedException extends ApplicationException {
  constructor(message = 'Authentication required.') {
    super(message, HttpStatus.UNAUTHORIZED);
  }
}
