import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { tap } from 'rxjs';
import type {
  CreateWorkItemDto,
  UpdateWorkItemDto,
  WorkItemDto,
} from '@mean-enterprise/shared';

@Injectable({ providedIn: 'root' })
export class WorkItemsService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/work-items`;

  readonly items = signal<WorkItemDto[]>([]);
  readonly loading = signal<boolean>(false);
  readonly error = signal<string | null>(null);

  load(): void {
    this.loading.set(true);
    this.error.set(null);

    this.http.get<WorkItemDto[]>(this.baseUrl).subscribe({
      next: (data) => {
        this.items.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load work items');
        this.loading.set(false);
      },
    });
  }

  create(payload: CreateWorkItemDto) {
    this.error.set(null);
    return this.http.post<WorkItemDto>(this.baseUrl, payload).pipe(
      tap((created) => {
        this.items.update((curr) => [created, ...curr]);
      })
    );
  }

  updateStatus(id: string, dto: UpdateWorkItemDto) {
    this.error.set(null);
    return this.http.patch<WorkItemDto>(`${this.baseUrl}/${id}`, dto).pipe(
      tap((updated) => {
        this.items.update((curr) =>
          curr.map((item) => (item.id === id ? updated : item))
        );
      })
    );
  }

  remove(id: string) {
    this.error.set(null);
    return this.http.delete<void>(`${this.baseUrl}/${id}`).pipe(
      tap(() => {
        this.items.update((curr) => curr.filter((item) => item.id !== id));
      })
    );
  }
}
