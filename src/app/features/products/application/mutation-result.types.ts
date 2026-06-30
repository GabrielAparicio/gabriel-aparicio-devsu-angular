import { AppError } from '../../../core/api/api.error.types';

export type MutationResult<T = void> =
  | {
      success: true;
      data?: T;
      message: string;
    }
  | ({
      success: false;
    } & AppError);
