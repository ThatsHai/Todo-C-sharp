import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Post } from '../models/post.model';

@Injectable({ providedIn: 'root' })
export class PostService {
  constructor(private http: HttpClient) {}
  private posts = signal<Post[]>([
    {
      userId: 5,
      id: 59,
      title: 'qui commodi dolor at maiores et quis id accusantium',
      body: 'perspiciatis et quam ea autem temporibus non voluptatibus qui\nbeatae a earum officia nesciunt dolores suscipit voluptas et\nanimi doloribus cum rerum quas et magni\net hic ut ut commodi expedita sunt',
    },
    {
      userId: 6,
      id: 60,
      title: 'consequatur placeat omnis quisquam quia reprehenderit fugit veritatis facere',
      body: 'asperiores sunt ab assumenda cumque modi velit\nqui esse omnis\nvoluptate et fuga perferendis voluptas\nillo ratione amet aut et omnis',
    },
  ]);
  visiblePosts = this.posts;

  addPost(newPost: Post){
    this.posts.update(posts => [...posts, newPost])
  }
}
