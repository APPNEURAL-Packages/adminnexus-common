import { IsOptional, IsString } from 'class-validator';

export class BaseRequestDto {
  @IsOptional()
  @IsString()
  requestId?: string;

  @IsOptional()
  @IsString()
  tenantId?: string;

  @IsOptional()
  @IsString()
  orgId?: string;

  @IsOptional()
  @IsString()
  actorId?: string; // current user id
}
