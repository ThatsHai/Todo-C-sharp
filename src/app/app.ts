import { Component, signal } from '@angular/core';
import { NewTodoPage } from './features/newTodo/pages/new-todo-page.component';

@Component({
  selector: 'app-root',
  imports: [NewTodoPage],
  template: `<app-new-todo-page></app-new-todo-page>`,
  styleUrl: './app.css',
  standalone: true,
})
export class App {
  // =============================

  constructor() {}

  //===============================

  protected readonly title = signal('my-app');
}
