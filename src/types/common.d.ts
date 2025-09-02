export interface ApiResponse<T> {
  data: T;
  success: boolean;
}

// Usage
// type DepartmentsAPI = ApiResponse<Department[]>

export interface DemoApiResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T;
}
