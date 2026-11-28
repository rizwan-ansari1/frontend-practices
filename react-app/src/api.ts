import axios from "axios";

export interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

interface ApiErrorBody {
  message?: string;
}

export type NewTodo = Omit<Todo, "id">;

export const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 5000,
  headers: { Accept: "application/json" },
});

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError<ApiErrorBody>(error)) {
    if (error.response) {
      const extra = error.response.data?.message;
      return `Server replied ${error.response.status} ${extra ? `:${extra}` : ""}`;
    }
    if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
      return "The request took too long (timeout).";
    }
    if (error.request) {
      return "No reply from the server . Check your connection";
    }
  }
  if (error instanceof Error) return error.message;
  return "Something unknow went wrong";
}
