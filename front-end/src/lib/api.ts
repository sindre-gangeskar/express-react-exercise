import type { APIResponse } from './definitions';
const host = import.meta.env.VITE_BACKEND_HOST;
const port = import.meta.env.VITE_BACKEND_PORT;

export async function getTestData(): Promise<APIResponse> {
  try {
    await new Promise(resolve => setTimeout(resolve, 3000));
    const response = await fetch(`${host}:${port}/`, { headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, method: 'GET' });
    if (!response.ok) throw new Error('Failed to fetch data');
    
    const data = await response.json();
    return { status: 200, message: data.message } as APIResponse;
  } catch (error) {
    console.error(error);
    if (error instanceof TypeError) {
      return { status: 500, message: 'Cannot connect to backend api' };
    }
    return { status: 500, message: 'An internal server error has occurred while trying to fetch test data' } as APIResponse
  }
}