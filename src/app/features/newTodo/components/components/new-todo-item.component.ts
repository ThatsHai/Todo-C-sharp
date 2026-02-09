import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NewTodo } from '../../models/newtodo.models';

@Component({
  standalone: true,
  selector: 'app-new-todo-item',
  template: `
    <li class="flex justify-between items-center">
      <div class="flex items-center gap-2 cursor-pointer" (click)="onToggle()">
        <input type="checkbox" [checked]="todo.taskCompleted" readonly />
        <span [class.line-through]="todo.taskCompleted">
          {{ todo.taskName }}
        </span>
      </div>

      <button class="text-red-500" (click)="onDelete($event)">X</button>
    </li>
  `,
})
export class NewTodoItemComponent {
  @Input({ required: true }) todo!: NewTodo;

  @Output() toggle = new EventEmitter<string>();
  @Output() deleteItem = new EventEmitter<string>();

  onToggle() {
    this.toggle.emit(this.todo.id);
  }

  onDelete(event: MouseEvent) {
    event.stopPropagation();
    this.deleteItem.emit(this.todo.id);
  }
}
