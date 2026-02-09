import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { PostItem } from './post-item.component';
import { Input } from '@angular/core';
import { Post } from '../models/post.model';
import { FormControl } from '@angular/forms';

@Component({
  imports: [PostItem, NgFor],
  selector: 'app-post-list',
  standalone: true,
  template:
    '<app-post-item *ngFor="let post of posts; trackBy: trackById" [post]="post"></app-post-item>',
})
export class PostList {
  @Input({required: true}) posts!: Post[]

  trackById(index: number, post: Post) {
    return post.id;
  }
}
