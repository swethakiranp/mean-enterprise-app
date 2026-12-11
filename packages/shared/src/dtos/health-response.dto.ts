import { ApiStatus } from '../enums/api-status.enum';

export interface HealthResponseDto {
  status: ApiStatus;
  timestamp: string;
}
