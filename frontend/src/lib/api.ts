interface ApiResponse<T = any> {
  error: boolean;
  message: string;
  data: T | null;
}

const API_URL = import.meta.env.VITE_API_URL;

export async function apiRequest<T>(
  endpoint: string,
  method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE' = 'GET',
  body?: any
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    const data = await response.json();
    return data;
  } catch (error) {
    return {
      error: true,
      message: error instanceof Error ? error.message : 'Network error',
      data: null,
    };
  }
}
