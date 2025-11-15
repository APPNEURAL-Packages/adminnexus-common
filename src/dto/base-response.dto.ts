import { ApiProperty } from '@nestjs/swagger';

/**
 * ---------------------------------------------------------
 *  BASE RESPONSE DTO
 * ---------------------------------------------------------
 *  Unified API response format across all AdminNexus services.
 *  Ensures:
 *   ✔ Consistency
 *   ✔ Traceability (requestId)
 *   ✔ Debuggable metadata
 *   ✔ Safe error encapsulation
 *   ✔ Works with ResponseTransformInterceptor
 * ---------------------------------------------------------
 */

export class BaseResponseMeta {
  @ApiProperty({ example: 'req-12345', required: false })
  requestId?: string;

  @ApiProperty({
    example: '2025-01-01T12:00:00.000Z',
    description: 'ISO timestamp when the response was created',
  })
  timestamp!: string;

  @ApiProperty({
    example: 'identity-service',
    required: false,
    description: 'Name of the microservice responding (optional)',
  })
  service?: string;
}

export class BaseResponseDto<T = any> {
  @ApiProperty({ example: true })
  success!: boolean;

  @ApiProperty({ example: 'Operation successful' })
  message!: string;

  @ApiProperty({ required: false })
  data?: T;

  @ApiProperty({
    type: BaseResponseMeta,
    required: false,
  })
  meta?: BaseResponseMeta;

  constructor(partial: Partial<BaseResponseDto<T>>) {
    Object.assign(this, partial);
  }

  /* -----------------------------------------------------
   *  SUCCESS RESPONSE
   * ----------------------------------------------------- */
  static ok<T>(
    data: T,
    message = 'OK',
    requestId?: string,
    serviceName?: string,
  ): BaseResponseDto<T> {
    return new BaseResponseDto<T>({
      success: true,
      message,
      data,
      meta: {
        requestId,
        timestamp: new Date().toISOString(),
        service: serviceName,
      },
    });
  }

  /* -----------------------------------------------------
   *  FAILURE RESPONSE
   * ----------------------------------------------------- */
  static fail(
    message: string,
    requestId?: string,
    errorCode?: string,
    errorDetails?: any,
    serviceName?: string,
  ): BaseResponseDto {
    return new BaseResponseDto({
      success: false,
      message,
      data: errorDetails
        ? { code: errorCode, details: errorDetails }
        : undefined,
      meta: {
        requestId,
        timestamp: new Date().toISOString(),
        service: serviceName,
      },
    });
  }
}
