import { BaseResponse } from '../dtos/base-response.dto';

export class ErrorResponse extends BaseResponse<null> {
  code?: string;
  details?: unknown;

  constructor(message: string, code?: string, details?: unknown) {
    super(false, null, message);
    this.code = code;
    this.details = details;
  }
}
