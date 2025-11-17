import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, map } from 'rxjs';
import { BaseResponseDto } from '../dtos/base-response.dto';

@Injectable()
export class ResponseTransformInterceptor implements NestInterceptor {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const requestId =
      request.headers['x-request-id'] || request.headers['request-id'];

    return next.handle().pipe(
      map((data) => {
        if (data instanceof BaseResponseDto) {
          return data;
        }
        return BaseResponseDto.ok(data, 'OK', requestId);
      }),
    );
  }
}
