import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { ApiResponseDto } from '../responses';
import { RequestContextService } from '../providers/request-context.service';

@Injectable()
export class TransformResponseInterceptor<T>
  implements NestInterceptor<T, ApiResponseDto<T>>
{
  constructor(private readonly context: RequestContextService) {}

  intercept(_: ExecutionContext, next: CallHandler<T>): Observable<ApiResponseDto<T>> {
    return next.handle().pipe(
      map((data) => {
        const response = new ApiResponseDto<T>({
          success: true,
          data,
          timestamp: new Date().toISOString(),
          correlationId: this.context.getCorrelationId() ?? 'unknown',
        });
        return response;
      }),
    );
  }
}
