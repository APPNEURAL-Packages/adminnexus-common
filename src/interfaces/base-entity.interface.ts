export interface BaseEntity {
  id: string;
  tenantId: string;
  orgId: string;
  createdAt: Date;
  updatedAt: Date;
  isDeleted?: boolean;
}
