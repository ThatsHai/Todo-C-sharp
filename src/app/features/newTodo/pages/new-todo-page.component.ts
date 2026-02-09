import { Component, inject } from '@angular/core';
import { NewTodoService } from '../services/new-todo.service';
import { NewTodoListComponent } from '../components/components/new-todo-list.component';
import { NewTodoFilterComponent } from '../components/components/new-todo-filter.component';
import { NewTodoInputComponent } from '../components/components/new-todo-input.component';
import { Store } from '@ngrx/store';
import { AsyncPipe } from '@angular/common';
import { NewTodoStore } from '../components/new-todo.store';
import { NewTodo } from '../models/newtodo.models';
import { effect } from '@angular/core';
import { PaginationButtonsComponent } from '../components/components/new-todo-pagination-button.component';

@Component({
  standalone: true,
  imports: [AsyncPipe, PaginationButtonsComponent, NewTodoListComponent, NewTodoFilterComponent, NewTodoInputComponent],
  selector: `app-new-todo-page`,
  templateUrl: `./new-todo-page.component.html`,
  providers: [NewTodoStore],
})
export class NewTodoPage {
  private readonly newTodoService = inject(NewTodoService);
  private readonly newTodoStore = inject(NewTodoStore);

  todo2 = this.newTodoStore.newTodo$;

  ngOnInit() {
    this.newTodoStore.fetchAllNewTodo();
  }

  onSearch(term: string) {
    return;
  }

  add(title: string) {
    if (!title.trim()) return;
    this.newTodoStore.addNewTodo(title);
    return;
  }

  logStore() {
    this.newTodoStore.newTodo$.subscribe((todos) => {
      console.log(todos);
    });
    this.newTodoStore.fetchPagedFilteredTodo();
  }

  toggle(id: string) {
    this.newTodoStore.toggleTodo(id);
  }

  deleteItem(id: string) {
    this.newTodoStore.removeTodo(id);
  }

  filterChange(filterType: 'all' | 'active' | 'completed') {
    this.newTodoStore.loadByFilter(filterType);
  }
}
