import { Component, inject } from '@angular/core';
import { TodoInputComponent } from '../../components/todo-input/todo-input.component';
import { TodoListComponent } from '../../components/todo-list/todo-list.component';
import { TodoFilter } from '../../components/todo-filter/todo-filter.component';
import { TodoService } from '../../services/todo.service';
import { TodoSearch } from '../../components/todo-search.component';

@Component({
  standalone: true,
  imports: [TodoInputComponent, TodoListComponent, TodoFilter, TodoSearch],
  selector: 'app-todo-page',
  templateUrl: './todo-page.component.html',
})
export class TodoPageComponent {
  private readonly todoService = inject(TodoService);

  readonly todos = this.todoService.visibleTodos;

  ngOnInit() {
    this.todoService.init();
  }

  onSearch(term: string) {
    this.todoService.setSearch(term);
  }

  add(title: string) {
    this.todoService.add(title);
  }

  toggle(id: number) {
    this.todoService.toggle(id);
  }

  deleteItem(id: number) {
    this.todoService.deleteItem(id);
  }

  filterChange(filterType: string) {
    this.todoService.changeFilter(filterType);
  }


}
