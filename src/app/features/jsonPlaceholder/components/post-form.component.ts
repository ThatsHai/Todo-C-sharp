import { Component, EventEmitter, Output, output } from '@angular/core';
import { FormGroup, ReactiveFormsModule, FormControl, Validators } from '@angular/forms';
import { NgIf } from '@angular/common';
import { Post } from '../models/post.model';
import { duplicateTitleCheck, numbersOnly } from '../validators/post.validators';

@Component({
  selector: 'app-post-form',
  imports: [ReactiveFormsModule, NgIf],
  template: `
    <form [formGroup]="postForm" class="space-y-4" (ngSubmit)="onSubmit()">
      <input
        formControlName="title"
        placeholder="Title"
        class="w-full rounded-md border-2 border-gray-300 px-3 py-2 text-sm
           focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
      <p *ngIf="title.touched && title.errors?.['minlength']">That title isn't long enough</p>
      <p *ngIf="title.touched && title.errors?.['numbersOnly']">That title can only has numbers</p>
      <p *ngIf="title.touched && title.errors?.['duplicateTitle']">
        There is already a similar title
      </p>

      <textarea
        formControlName="body"
        placeholder="Post content"
        rows="4"
        class="w-full rounded-md border-2 border-gray-300 px-3 py-2 text-sm
           resize-none focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      ></textarea>
      <p *ngIf="body.touched && body.invalid">That body isn't long enough</p>

      <button
        type="submit"
        class="w-full rounded-md bg-blue-600 py-2 text-sm font-medium text-white  mb-6
           hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50"
      >
        Submit
      </button>
    </form>
  `,
  standalone: true,
})
export class PostForm {
  submittedData = output<Post>();

  postForm = new FormGroup({
    id: new FormControl(2, { nonNullable: true }),
    userId: new FormControl(2, { nonNullable: true }),
    title: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        duplicateTitleCheck(),
        Validators.minLength(2),
        numbersOnly(),
      ],
    }),

    body: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(5)],
    }),
  });

  ngOnInit() {
    this.postForm.valueChanges.subscribe(console.log);
  }

  onSubmit() {
    if (this.postForm.invalid) {
      return;
    }
    this.submittedData.emit(this.postForm.getRawValue());
    console.log('Form submitted:', this.postForm.value);
  }

  get title(): FormControl<string> {
    return this.postForm.get('title') as FormControl<string>;
  }
  get body(): FormControl<string> {
    return this.postForm.get('body') as FormControl<string>;
  }
}
