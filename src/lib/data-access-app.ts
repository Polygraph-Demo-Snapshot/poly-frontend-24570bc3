const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export interface AppInfo {
  title: string;
}

export async function getAppTitle(): Promise<string> {
  const res = await fetch(`${API_BASE}/api/app-title`);
  if (!res.ok) throw new Error('Failed to fetch app title');
  const data = (await res.json()) as AppInfo;
  return data.title;
}
