import { Component, ElementRef, ViewChild, AfterViewInit, DestroyRef } from '@angular/core';
import { fromEvent, Subject, withLatestFrom } from 'rxjs';
import { map, debounceTime, distinctUntilChanged, filter } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Output, EventEmitter } from '@angular/core';
import { FormControl } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-todo-search',
  templateUrl: './todo-search.component.html',
  imports: [ReactiveFormsModule],
})
export class TodoSearch {
  searchControl = new FormControl('', { nonNullable: true });

  @Output()
  searchChange = new EventEmitter<string>();

  ngOnInit() {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(400),
        distinctUntilChanged(),
        takeUntilDestroyed(),
      )
      .subscribe((value) => {
        this.searchChange.emit(value);
      });
  }
}
