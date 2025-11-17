import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { BaseResponseDto } from '../dtos/base-response.dto';
import { AppException } from '../exceptions/app.exception';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    const requestId =
      request.headers['x-request-id'] ||
      request.headers['request-id'] ||
      request.id;

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let body: any = {
      message: 'Internal server error',
      code: 'INTERNAL_ERROR',
    };

    if (exception instanceof AppException) {
      status = exception.getStatus();
      const res: any = exception.getResponse();
      body = {
        message: res.message || exception.message,
        code: res.code,
        details: res.details,
      };
    } else if (exception instanceof HttpException) {
      status = exception.getStatus();
      const res: any = exception.getResponse();
      body = {
        message: res.message || res.error || 'HTTP Error',
        code: res.code || 'HTTP_ERROR',
        details: res.details,
      };
    } else if (exception instanceof Error) {
      body = {
        message: exception.message,
        code: 'UNHANDLED_ERROR',
      };
    }

    const errorResponse = BaseResponseDto.fail(body.message, requestId);
    // Attach error code & details inside data for consistency
    errorResponse.data = {
      code: body.code,
      details: body.details,
    };

    response.status(status).json(errorResponse);
  }
}
