import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgFor } from '@angular/common';
import { NewTodo } from '../../models/newtodo.models';
import { NewTodoItemComponent } from './new-todo-item.component';

@Component({
  standalone: true,
  selector: 'app-new-todo-list',
  imports: [NgFor, NewTodoItemComponent],
  template: `
    <ul class="mt-4 space-y-2">
      <app-new-todo-item
        *ngFor="let todo of todos"
        [todo]="todo"
        (toggle)="toggle.emit($event)"
        (deleteItem)="deleteItem.emit($event)"
      ></app-new-todo-item>
    </ul>
  `,
})
export class NewTodoListComponent {
  @Input({ required: true }) todos!: NewTodo[] | null;

  @Output() toggle = new EventEmitter<string>();
  @Output() deleteItem = new EventEmitter<string>();
}
