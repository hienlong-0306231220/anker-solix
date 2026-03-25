  export interface IResponse<T = any, E = any> {
    status: boolean;
    message: string;
    data?: T;
    error_code: number;
    errors?: E;
  }
