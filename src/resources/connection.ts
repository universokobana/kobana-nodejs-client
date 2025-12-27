import axios, { AxiosInstance, AxiosError, AxiosRequestConfig } from 'axios';
import type { Configuration } from '../configuration';
import type { ApiResponse, RequestOptions } from '../types/api';
import {
  APIError,
  ConnectionError,
  UnauthorizedError,
  ResourceNotFoundError,
} from '../errors';
import { keysToSnakeCase, keysToCamelCase } from '../utils/object';

export class Connection {
  private axiosInstance: AxiosInstance | null = null;
  private configuration: Configuration;

  constructor(configuration: Configuration) {
    this.configuration = configuration;
  }

  private getAxiosInstance(): AxiosInstance {
    if (this.axiosInstance && !this.configuration.debug) {
      return this.axiosInstance;
    }

    this.axiosInstance = axios.create({
      baseURL: this.configuration.getBaseUrl(),
      headers: this.configuration.getHeaders(),
      timeout: 30000,
    });

    return this.axiosInstance;
  }

  async request<T>(
    method: 'get' | 'post' | 'put' | 'patch' | 'delete',
    url: string,
    data?: Record<string, unknown>,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T>> {
    const config: AxiosRequestConfig = {
      method,
      url,
    };

    if (options.idempotencyKey) {
      config.headers = {
        ...config.headers,
        'X-Idempotency-Key': options.idempotencyKey,
      };
    }

    if (data) {
      const transformedData = keysToSnakeCase(data);
      if (method === 'get') {
        config.params = transformedData;
      } else {
        config.data = transformedData;
      }
    }

    try {
      const response = await this.getAxiosInstance().request(config);
      const responseData = response.data
        ? keysToCamelCase(response.data as Record<string, unknown>)
        : response.data;

      return {
        data: responseData as T,
        status: response.status,
        headers: response.headers as Record<string, string>,
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async get<T>(
    url: string,
    params?: Record<string, unknown>,
    options?: RequestOptions
  ): Promise<ApiResponse<T>> {
    return this.request<T>('get', url, params, options);
  }

  async post<T>(
    url: string,
    data?: Record<string, unknown>,
    options?: RequestOptions
  ): Promise<ApiResponse<T>> {
    return this.request<T>('post', url, data, options);
  }

  async put<T>(
    url: string,
    data?: Record<string, unknown>,
    options?: RequestOptions
  ): Promise<ApiResponse<T>> {
    return this.request<T>('put', url, data, options);
  }

  async patch<T>(
    url: string,
    data?: Record<string, unknown>,
    options?: RequestOptions
  ): Promise<ApiResponse<T>> {
    return this.request<T>('patch', url, data, options);
  }

  async delete<T>(url: string, options?: RequestOptions): Promise<ApiResponse<T>> {
    return this.request<T>('delete', url, undefined, options);
  }

  private handleError(error: unknown): Error {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<{
        errors?: Array<{ message: string }>;
        error?: string;
        message?: string;
      }>;

      if (!axiosError.response) {
        return new ConnectionError(
          axiosError.message || 'Network error: Unable to connect to API'
        );
      }

      const { status, data } = axiosError.response;

      const errors: string[] = [];
      if (data?.errors && Array.isArray(data.errors)) {
        errors.push(...data.errors.map((e) => e.message || String(e)));
      } else if (data?.error) {
        errors.push(data.error);
      } else if (data?.message) {
        errors.push(data.message);
      }

      switch (status) {
        case 401:
          return new UnauthorizedError(errors[0]);
        case 404:
          return new ResourceNotFoundError(errors[0]);
        default:
          return new APIError({
            status,
            responseBody: data,
            errors,
            message: errors[0],
          });
      }
    }

    if (error instanceof Error) {
      return new ConnectionError(error.message);
    }

    return new ConnectionError('An unknown error occurred');
  }
}
