import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable, map } from 'rxjs';
import { BaseResponseDto } from '../dto';

@Injectable()
export class ResponseTransformInterceptor<T>
  implements NestInterceptor<T, BaseResponseDto<T>>
{
  intercept(_: ExecutionContext, next: CallHandler<T>): Observable<BaseResponseDto<T>> {
    return next.handle().pipe(
      map((data) => new BaseResponseDto<T>(true, data, 'Request completed successfully')),
    );
  }
}
