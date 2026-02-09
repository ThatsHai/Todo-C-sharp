import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgFor } from '@angular/common';
import { TodoItemComponent } from '../todo-item/todo-item.component';
import { Todo } from '../../models/todo.models';

@Component({
  standalone: true,
  selector: 'app-todo-list',
  imports: [NgFor, TodoItemComponent],
  template: `
    <ul class="mt-4 space-y-2">
      <app-todo-item
        *ngFor="let todo of todos"
        [todo]="todo"
        (toggle)="toggle.emit($event)"
        (deleteItem)="deleteItem.emit($event)"
      ></app-todo-item>
    </ul>
  `,
})
export class TodoListComponent {
  @Input({ required: true }) todos!: Todo[];
  @Output() toggle = new EventEmitter<number>();
  @Output() deleteItem = new EventEmitter<number>();
  
}
