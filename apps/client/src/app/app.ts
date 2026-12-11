import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  WorkItemPriority,
  WorkItemStatus,
  type WorkItemDto,
} from '@mean-enterprise/shared';
import { WorkItemsService } from './services/work-items.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  template: `
    <main style="max-width: 720px; margin: 2rem auto; font-family: system-ui, sans-serif;">
      <h1>MEAN Enterprise — Work Items</h1>

      <form (ngSubmit)="onCreate()" style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1.5rem;">
        <input
          type="text"
          name="title"
          [(ngModel)]="title"
          placeholder="New work item title..."
          required
          style="flex: 1; min-width: 220px; padding: 0.5rem;"
        />
        <select name="priority" [(ngModel)]="priority" style="padding: 0.5rem;">
          @for (p of priorities; track p) {
            <option [value]="p">{{ p }}</option>
          }
        </select>
        <button type="submit" [disabled]="submitting()" style="padding: 0.5rem 1rem;">
          Add
        </button>
      </form>

      @if (workItems.error(); as err) {
        <p style="color: #b91c1c;">{{ err }}</p>
      }

      @if (workItems.loading()) {
        <p>Loading work items...</p>
      } @else {
        <ul style="list-style: none; padding: 0; display: grid; gap: 0.75rem;">
          @for (item of workItems.items(); track item.id) {
            <li style="border: 1px solid #d1d5db; border-radius: 6px; padding: 0.75rem; display: flex; justify-content: space-between; align-items: center; gap: 1rem;">
              <div>
                <strong>{{ item.title }}</strong>
                <div style="font-size: 0.875rem; color: #4b5563; margin-top: 0.25rem;">
                  Status: <strong>{{ item.status }}</strong> · Priority: <strong>{{ item.priority }}</strong>
                </div>
              </div>
              <div style="display: flex; gap: 0.5rem;">
                <button type="button" (click)="cycleStatus(item)">Next Status</button>
                <button type="button" (click)="onDelete(item.id)">Delete</button>
              </div>
            </li>
          } @empty {
            <p>No work items yet. Create one above.</p>
          }
        </ul>
      }
    </main>
  `,
})
export class App implements OnInit {
  protected readonly workItems = inject(WorkItemsService);
  protected readonly priorities = Object.values(WorkItemPriority);

  protected title = '';
  protected priority: WorkItemPriority = WorkItemPriority.Medium;
  protected readonly submitting = signal(false);

  private readonly statusOrder: WorkItemStatus[] = [
    WorkItemStatus.Todo,
    WorkItemStatus.InProgress,
    WorkItemStatus.Done,
  ];

  ngOnInit(): void {
    this.workItems.load();
  }

  onCreate(): void {
    const trimmed = this.title.trim();
    if (!trimmed) return;

    this.submitting.set(true);
    this.workItems
      .create({
        title: trimmed,
        description: '',
        status: WorkItemStatus.Todo,
        priority: this.priority,
      })
      .subscribe({
        next: () => {
          this.title = '';
          this.submitting.set(false);
        },
        error: () => {
          this.submitting.set(false);
        },
      });
  }

  cycleStatus(item: WorkItemDto): void {
    const idx = this.statusOrder.indexOf(item.status);
    const nextStatus = this.statusOrder[(idx + 1) % this.statusOrder.length];
    this.workItems.updateStatus(item.id, { status: nextStatus }).subscribe();
  }

  onDelete(id: string): void {
    this.workItems.remove(id).subscribe();
  }
}
