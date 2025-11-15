export class PaginationDto {
  page: number = 1;
  limit: number = 20;
  sortBy?: string;
  order?: 'asc' | 'desc';
  search?: string;

  constructor(data?: Partial<PaginationDto>) {
    if (!data) {
      return;
    }

    Object.assign(this, data);
  }
}
