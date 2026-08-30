export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code: string;
  };
}

export function successResponse<T>(data: T, message?: string): ApiResponse<T> {
  return {
    success: true,
    data,
  };
}

export function errorResponse(
  message: string,
  code: string = 'INTERNAL_ERROR'
): ApiResponse {
  return {
    success: false,
    error: {
      message,
      code,
    },
  };
}
