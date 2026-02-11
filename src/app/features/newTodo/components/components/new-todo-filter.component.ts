import { Component, EventEmitter, inject, Output } from '@angular/core';
import { NewTodoStore } from '../new-todo.store';
import { AsyncPipe, NgClass } from '@angular/common';

export type TodoFilterType = 'all' | 'active' | 'completed';

@Component({
  standalone: true,
  imports: [AsyncPipe, NgClass],
  selector: 'app-new-todo-filter',
  template: `
    <div class="flex gap-2 mt-4 justify-center">
      <button
        class="px-3 py-1 rounded border"
        [ngClass]="{ 'border-2 border-blue-500': (filterType$ | async) === 'all' }"
        (click)="change('all')"
      >
        All
      </button>

      <button
        class="px-3 py-1 rounded border"
        [ngClass]="{ 'border-2 border-blue-500': (filterType$ | async) === 'active' }"
        (click)="change('active')"
      >
        Active
      </button>

      <button
        class="px-3 py-1 rounded border"
        [ngClass]="{ 'border-2 border-blue-500': (filterType$ | async) === 'completed' }"
        (click)="change('completed')"
      >
        Completed
      </button>
    </div>
  `,
})
export class NewTodoFilterComponent {
  @Output() filterChange = new EventEmitter<TodoFilterType>();
  private readonly store = inject(NewTodoStore)
  filterType$ = this.store.filterType$

  change(filter: TodoFilterType) {
    this.filterChange.emit(filter);
  }
}
