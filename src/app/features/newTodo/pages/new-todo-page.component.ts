import { Component, inject } from '@angular/core';
import { NewTodoService } from '../services/new-todo.service';
import { NewTodoListComponent } from '../components/components/new-todo-list.component';
import { NewTodoFilterComponent } from '../components/components/new-todo-filter.component';
import { NewTodoInputComponent } from '../components/components/new-todo-input.component';
import { AsyncPipe } from '@angular/common';
import { NewTodoStore } from '../components/new-todo.store';
import { NewTodo } from '../models/newtodo.models';
import { NewTodoSearch } from '../components/components/new-todo-search.component';
import { PaginationButtonsComponent } from '../components/components/new-todo-pagination-button.component';

@Component({
  standalone: true,
  imports: [
    AsyncPipe,
    NewTodoSearch,
    PaginationButtonsComponent,
    NewTodoListComponent,
    NewTodoFilterComponent,
    NewTodoInputComponent,
  ],
  selector: `app-new-todo-page`,
  templateUrl: `./new-todo-page.component.html`,
  providers: [NewTodoStore],
})
export class NewTodoPage {
  private readonly newTodoService = inject(NewTodoService);
  private readonly newTodoStore = inject(NewTodoStore);

  todo2 = this.newTodoStore.newTodo$;

  ngOnInit() {
    // this.newTodoStore.fetchAllNewTodo();
    this.newTodoStore.fetchPagedFilteredTodo();
  }

  onSearch(term: string) {
    return;
  }

  add(title: string) {
    if (!title.trim()) return;
    this.newTodoStore.addNewTodo(title);
    return;
  }

  toggle(id: string) {
    this.newTodoStore.toggleTodo(id);
  }

  deleteItem(id: string) {
    this.newTodoStore.removeTodo(id);
  }

  filterChange(filterType: 'all' | 'active' | 'completed') {
    this.newTodoStore.setPage(1)
    this.newTodoStore.setFilterType(filterType);
  }

  doSomething(){
    this.newTodoStore.page$.subscribe((value) => console.log(value)).unsubscribe()
  }
}
