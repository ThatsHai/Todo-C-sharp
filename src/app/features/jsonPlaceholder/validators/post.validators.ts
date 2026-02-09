import { inject } from '@angular/core';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { PostService } from '../services/post.service';

export function duplicateTitleCheck(): ValidatorFn {
  const postService = inject(PostService);

  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value as string;
    if (!value) return null;
    const posts = postService.visiblePosts();
    const isDuplicate = posts.some((p) => p.title === value);
    return isDuplicate ? { duplicateTitle: true } : null;
  };
}

//   const isNumeric = /^\d+$/.test(value);
export function numbersOnly(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (value === null || value === '') {
      return null;
    }
    const isNumeric = /^\d+$/.test(value);
    return isNumeric ? null : { numbersOnly: true };
  };
}
