import { Global, Module } from '@nestjs/common';
import { CommonLoggerService } from './common-logger.service';

@Global()
@Module({
  providers: [CommonLoggerService],
  exports: [CommonLoggerService],
})
export class CommonLoggerModule {}
