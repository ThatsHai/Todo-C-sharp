import { Component } from '@angular/core';
import { Output, EventEmitter } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-todo-input',
  template: `
    <input #todoInput class="border p-2 w-full" placeholder="New todo" (keyup.enter)="submit(todoInput)" />
  `,
})
export class TodoInputComponent {
  @Output() add = new EventEmitter<string>();

  submit(input: HTMLInputElement) {
    const value = input.value.trim();
    if (!value) return;
    
    this.add.emit(value);
    input.value = '';
  }
}
