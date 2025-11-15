import { BadRequestException } from '@nestjs/common';

export class ValidationException extends BadRequestException {
  constructor(message = 'Validation failed', public readonly errors?: unknown) {
    super({ message, errors });
  }
}
