import { HttpStatus } from '@nestjs/common';
import { ApplicationException } from './application.exception';

export class ValidationException extends ApplicationException {
  constructor(message = 'Validation failed.') {
    super(message, HttpStatus.UNPROCESSABLE_ENTITY);
  }
}
