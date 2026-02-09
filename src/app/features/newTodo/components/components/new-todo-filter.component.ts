import { Component, EventEmitter, Output } from '@angular/core';

export type TodoFilterType = 'all' | 'active' | 'completed';

@Component({
  standalone: true,
  selector: 'app-new-todo-filter',
  template: `
    <div class="flex gap-2 mt-4 justify-center">
      <button class="px-3 py-1 border rounded" (click)="change('all')">All</button>

      <button class="px-3 py-1 border rounded" (click)="change('active')">Active</button>

      <button class="px-3 py-1 border rounded" (click)="change('completed')">Completed</button>
    </div>
  `,
})
export class NewTodoFilterComponent {
  @Output() filterChange = new EventEmitter<TodoFilterType>();

  change(filter: TodoFilterType) {
    this.filterChange.emit(filter);
  }
}
