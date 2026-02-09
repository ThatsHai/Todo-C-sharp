import { Component, Input } from '@angular/core';
import { Post } from '../models/post.model';

@Component({
  selector: 'app-post-item',
  standalone: true,
  template: `
    <div class="border p-3 rounded mb-2">
      <h3 class="font-bold">{{ post.title }}</h3>
      <h5 class="italic">id nguoi dang: {{ post.userId }}</h5>
      <p class="text-sm text-gray-600">{{ post.body }}</p>
    </div>
  `,
})
export class PostItem {
  @Input() post!: Post;
}
