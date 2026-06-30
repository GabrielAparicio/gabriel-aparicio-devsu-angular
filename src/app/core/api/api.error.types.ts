export type AppErrorCode = 'VALIDATION_ERROR' | 'NOT_FOUND' | 'NETWORK_ERROR' | 'UNKNOWN';

export interface AppError {
  code: AppErrorCode;
  message: string;
}
