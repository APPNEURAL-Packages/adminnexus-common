import { HttpStatus } from '@nestjs/common';
import { ApplicationException } from './application.exception';

export class DomainConflictException extends ApplicationException {
  constructor(message = 'Entity already exists.') {
    super(message, HttpStatus.CONFLICT);
  }
}
