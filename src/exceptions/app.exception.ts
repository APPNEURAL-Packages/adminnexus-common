import { HttpException, HttpStatus } from '@nestjs/common';
import { ExceptionCode } from './exception-codes.enum';

export class AppException extends HttpException {
  readonly code: ExceptionCode;
  readonly details?: any;

  constructor(
    message: string,
    code: ExceptionCode = ExceptionCode.INTERNAL_ERROR,
    status: HttpStatus = HttpStatus.INTERNAL_SERVER_ERROR,
    details?: any,
  ) {
    super({ message, code, details }, status);
    this.code = code;
    this.details = details;
  }

  static notFound(message = 'Resource not found', details?: any) {
    return new AppException(
      message,
      ExceptionCode.NOT_FOUND,
      HttpStatus.NOT_FOUND,
      details,
    );
  }

  static conflict(message = 'Conflict', details?: any) {
    return new AppException(
      message,
      ExceptionCode.CONFLICT,
      HttpStatus.CONFLICT,
      details,
    );
  }

  static badRequest(message = 'Bad request', details?: any) {
    return new AppException(
      message,
      ExceptionCode.VALIDATION_FAILED,
      HttpStatus.BAD_REQUEST,
      details,
    );
  }
}
