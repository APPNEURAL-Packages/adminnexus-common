import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Connection, createConnection } from 'mongoose';

@Injectable()
export class TenantDatabaseService implements OnModuleDestroy {
  private readonly connections = new Map<string, Connection>();

  constructor(private readonly configService: ConfigService) {}

  async getConnection(tenantId: string): Promise<Connection> {
    if (this.connections.has(tenantId)) {
      return this.connections.get(tenantId) as Connection;
    }

    const baseUri =
      this.configService.get<string>('database.defaultUri') ??
      'mongodb://localhost:27017/adminnexus';
    const normalizedTenant = tenantId.toLowerCase().replace(/[^a-z0-9]/gi, '_');
    const uri = `${baseUri}-${normalizedTenant}`;
    const connection = await createConnection(uri, {
      autoCreate: true,
      autoIndex: true,
    }).asPromise();

    this.connections.set(tenantId, connection);
    return connection;
  }

  async onModuleDestroy() {
    await Promise.all(
      Array.from(this.connections.values()).map((conn) =>
        conn.close().catch(() => undefined),
      ),
    );
    this.connections.clear();
  }
}
