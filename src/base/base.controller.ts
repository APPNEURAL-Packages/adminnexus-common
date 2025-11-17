import { BaseResponseDto } from '../dtos/base-response.dto';
import { RequestContext } from '../interfaces/request-context.interface';
import { ApiExtraModels, ApiOkResponse } from '@nestjs/swagger';

/**
 * ---------------------------------------------------------
 *  BASE CONTROLLER
 * ---------------------------------------------------------
 *  Provides:
 *   ✔ wrapOk() for consistent success responses
 *   ✔ wrapCreated() for POST operations
 *   ✔ wrapUpdated() for PUT/PATCH operations
 *   ✔ wrapDeleted() for DELETE operations
 *   ✔ attachServiceName() for metadata propagation
 *
 *  Notes:
 *   ✓ Automatically compatible with ResponseTransformInterceptor
 *   ✓ Can be overridden/extended by any microservice
 * ---------------------------------------------------------
 */

@ApiExtraModels(BaseResponseDto)
export abstract class BaseController {
  protected readonly serviceName: string;

  constructor(serviceName: string) {
    this.serviceName = serviceName;
  }

  /* -----------------------------------------------------
   *  SUCCESS RESPONSE HELPERS
   * ----------------------------------------------------- */

  protected wrapOk<T>(
    data: T,
    message = 'OK',
    ctx?: RequestContext,
  ): BaseResponseDto<T> {
    return BaseResponseDto.ok<T>(
      data,
      message,
      ctx?.requestId,
      this.serviceName,
    );
  }

  protected wrapCreated<T>(
    data: T,
    message = 'Created',
    ctx?: RequestContext,
  ): BaseResponseDto<T> {
    return BaseResponseDto.ok<T>(
      data,
      message,
      ctx?.requestId,
      this.serviceName,
    );
  }

  protected wrapUpdated<T>(
    data: T,
    message = 'Updated successfully',
    ctx?: RequestContext,
  ): BaseResponseDto<T> {
    return BaseResponseDto.ok<T>(
      data,
      message,
      ctx?.requestId,
      this.serviceName,
    );
  }

  protected wrapDeleted<T>(
    data: T,
    message = 'Deleted successfully',
    ctx?: RequestContext,
  ): BaseResponseDto<T> {
    return BaseResponseDto.ok<T>(
      data,
      message,
      ctx?.requestId,
      this.serviceName,
    );
  }
}
