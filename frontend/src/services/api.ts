import axios from "axios";

const api = axios.create({ baseURL: "/api", timeout: 20000 });

export async function check(path: "/health" | "/health/db"): Promise<string> {
  try {
    await api.get(path);
    return "Connected";
  } catch (error) {
    const detail = axios.isAxiosError(error) ? error.response?.data?.detail : null;
    return detail ?? "Not reachable. Is the backend running on port 8000?";
  }
}