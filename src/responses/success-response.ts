import { BaseResponseDto } from '../dto/base-response.dto';

export class SuccessResponse<T> extends BaseResponseDto<T> {
  constructor(data: T, message = 'OK', requestId?: string) {
    super(BaseResponseDto.ok(data, message, requestId));
  }
}
