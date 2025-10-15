import axios, { AxiosError } from 'axios';
import type { Todo } from '@repo/types';

export const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export type ApiErrorDetails = { path?: string; message: string };
export type ApiErrorResponse = { error?: { message: string; details?: ApiErrorDetails[] } };

export function getApiError(error: unknown): { message: string; details?: ApiErrorDetails[] } {
  const axErr = error as AxiosError<ApiErrorResponse>;
  const message = axErr.response?.data?.error?.message || axErr.message || 'Request failed';
  const details = axErr.response?.data?.error?.details;
  return { message, details };
}


export type UpdateTodoInput = Partial<Todo>;

export async function getTodos(query?: string): Promise<Todo[]> {
  const { data } = await api.get<Todo[]>('/todos', {
    params: query ? { q: query } : undefined,
  });
  return data;
}

export async function createTodo(input: Omit<Todo, 'id'>): Promise<Todo> {
  const { data } = await api.post<Todo>('/todos', input);
  return data;
}

export async function updateTodo(id: string, input: UpdateTodoInput): Promise<Todo> {
  const { data } = await api.put<Todo>(`/todos/${id}`, input);
  return data;
}

export async function deleteTodo(id: string): Promise<void> {
  await api.delete(`/todos/${id}`);
}
