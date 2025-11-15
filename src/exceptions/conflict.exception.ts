import { ConflictException } from '@nestjs/common';

export class CustomConflictException extends ConflictException {
  constructor(message = 'Conflict occurred') {
    super(message);
  }
}
