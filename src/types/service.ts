export type ServiceStatus = "operational" | "degraded" | "down" | "unknown";

export interface ResponseTimePoint {
  timestamp: string;
  responseTimeMs: number | null;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  url: string;
  status: ServiceStatus;
  responseTimeMs: number | null;
  lastCheckedAt: string | null;
  history: ResponseTimePoint[];
}
