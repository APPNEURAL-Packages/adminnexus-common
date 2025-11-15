import { Injectable } from '@nestjs/common';

@Injectable()
export class CommonConfigService {
  get<T = string>(key: string, fallback?: T): T | undefined {
    return (process.env[key] as T) ?? fallback;
  }
}
