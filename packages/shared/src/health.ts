export enum ApiStatus {
  Ok = 'OK',
  Degraded = 'DEGRADED',
  Error = 'ERROR',
}

export interface HealthResponseDto {
  status: ApiStatus;
  timestamp: string;
}
