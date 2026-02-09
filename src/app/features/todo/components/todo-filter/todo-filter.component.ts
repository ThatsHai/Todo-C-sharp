import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-todo-filter',
  template: `
    <div class="flex gap-2 mt-4 justify-center">
      <button class="px-3 py-1 border rounded" (click)="change('all')">All</button>

      <button class="px-3 py-1 border rounded" (click)="change('active')">Active</button>

      <button class="px-3 py-1 border rounded" (click)="change('completed')">Completed</button>
    </div>
  `,
})
export class TodoFilter {
  @Output() filterChange = new EventEmitter<string>();

  change(filter: string) {
    this.filterChange.emit(filter);
  }
}

