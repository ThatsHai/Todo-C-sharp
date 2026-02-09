import { Component, inject } from '@angular/core';
import { PostList } from '../components/post-list.component';
import { PostForm } from '../components/post-form.component';
import { Post } from '../models/post.model';
import { PostService } from '../services/post.service';

@Component({
  selector: 'post-page',
  imports: [PostForm, PostList],
  template: `<div class="flex w-full items-center justify-center">
    <div class="w-1/4">
      <app-post-form (submittedData)="onFormSubmit($event)"></app-post-form>
      <app-post-list [posts]="posts()"></app-post-list>
    </div>
  </div>`,
  standalone: true,
})
export class PostPage {
  private readonly postService = inject(PostService);
  readonly posts = this.postService.visiblePosts;
  onFormSubmit(form: Post) {
    console.log('Parent: ' + JSON.stringify(form));
    this.postService.addPost(form);
  }
}
