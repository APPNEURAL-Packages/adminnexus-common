import { HttpException, HttpStatus } from '@nestjs/common';

export class CustomException extends HttpException {
  constructor(message = 'Something went wrong', status = HttpStatus.INTERNAL_SERVER_ERROR, error?: string) {
    super({ message, error }, status);
  }
}
