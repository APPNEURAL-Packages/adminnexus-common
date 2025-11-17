import { BaseResponseDto } from '../dtos/base-response.dto';

export class ErrorResponse extends BaseResponseDto<null> {
  code?: string;
  details?: unknown;

  constructor(message: string, code?: string, details?: unknown, requestId?: string) {
    super(BaseResponseDto.fail(message, requestId));
    this.code = code;
    this.details = details;
  }
}
