import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    const apiKey = req.headers['x-api-key'];

    if (!apiKey || apiKey !== process.env.ADMINNEXUS_API_KEY) {
      throw new UnauthorizedException('Invalid api key');
    }

    return true;
  }
}
