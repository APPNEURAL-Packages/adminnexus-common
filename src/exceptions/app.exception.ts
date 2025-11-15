import { HttpException, HttpStatus } from '@nestjs/common';
import { ExceptionCodes } from './exception-codes.enum';

export class AppException extends HttpException {
  constructor(
    message: string,
    statusCode = HttpStatus.BAD_REQUEST,
    code = ExceptionCodes.GENERIC_ERROR,
  ) {
    super({ message, code }, statusCode);
  }
}
