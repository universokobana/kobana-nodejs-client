export interface ApiResponse<T> {
  data: T;
  status: number;
  headers: Record<string, string>;
}

export interface ApiErrorResponse {
  errors?: Array<{
    message: string;
    field?: string;
    code?: string;
  }>;
  error?: string;
  message?: string;
}

export interface PaginationParams {
  page?: number;
  perPage?: number;
}

export interface RequestOptions {
  idempotencyKey?: string;
  multipart?: boolean;
}
