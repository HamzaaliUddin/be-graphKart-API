export interface PaginationInput {
  page?: number | null;
  limit?: number | null;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export const normalizePagination = (input?: PaginationInput | null): { page: number; limit: number; skip: number } => {
  const page = Math.max(1, Number(input?.page ?? 1));
  const limit = Math.min(100, Math.max(1, Number(input?.limit ?? 20)));
  return { page, limit, skip: (page - 1) * limit };
};

export const buildPagedResult = <T>(items: T[], total: number, page: number, limit: number): PaginatedResult<T> => {
  const totalPages = Math.max(1, Math.ceil(total / limit));
  return {
    items,
    total,
    page,
    limit,
    totalPages,
    hasNext: page < totalPages,
    hasPrev: page > 1,
  };
};

export const escapeRegex = (str: string): string => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
