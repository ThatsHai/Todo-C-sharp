import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TodoPageComponent } from './features/todo/pages/todo-page/todo-page.component';
import { SpeedClickComponent } from './learnrxjs';
import { fromEvent, scan, Observable, of, switchMap, debounceTime, throttleTime, from } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PostPage } from './features/jsonPlaceholder/pages/post-page.component';
import { SignupForm } from './features/controlValueAccessor/signup-form.component';
import { NewTodoPage } from './features/newTodo/pages/new-todo-page.component';

@Component({
  selector: 'app-root',
  // imports: [TodoPageComponent, SpeedClickComponent, PostPage, SignupForm],
  // template: `<app-todo-page></app-todo-page>`,
  // template: '<app-signup-form></app-signup-form>',
  // template: "<post-page></post-page>",
  // template: `<app-speed-click></app-speed-click>`,
  // templateUrl: "./learnrxjs.html",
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
