import { BaseResponse } from '../dtos/base-response.dto';

export class SuccessResponse<T> extends BaseResponse<T> {
  constructor(data: T, message = 'OK') {
    super(true, data, message);
  }
}
