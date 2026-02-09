import { Component } from '@angular/core';
import { Input, Output, EventEmitter } from '@angular/core';
import { Todo } from '../../models/todo.models';

@Component({
  standalone: true,
  selector: 'app-todo-item',
  template: `
    <li class="flex justify-between items-center">
      <div class="flex items-center gap-2 cursor-pointer" (click)="toggle.emit(todo.todoTaskId)">
        <input type="checkbox" [checked]="todo.isCompleted" />
        <span [class.line-through]="todo.isCompleted">
          {{ todo.taskName }}
        </span>
      </div>

      <button
        class="text-red-500"
        (click)="deleteItem.emit(todo.todoTaskId); $event.stopPropagation()"
      >
        X
      </button>
    </li>
  `,
})
export class TodoItemComponent {
  @Input() todo!: Todo;
  @Output() toggle = new EventEmitter<number>();
  @Output() deleteItem = new EventEmitter<number>();
}
