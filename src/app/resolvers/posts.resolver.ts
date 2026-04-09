import { ResolveFn } from '@angular/router';
import { PostsService } from '../services/posts.service';
import { inject } from '@angular/core';

/**
 * Resolver dla użytkowników, pobiera widoczne posty
 * @returns {boolean} stan czy się udało
 */
export const postsResolver: ResolveFn<boolean> = async (route, state) => {
  return await inject(PostsService).getPosts().then(() => true).catch(() => false);
};

/**
 * Resolver postów dla admina, pobiera wszystkie posty
 * @returns {boolean} stan czy się udało
 */
export const adminPostsResolver: ResolveFn<boolean> = async (route, state) => {
  return await inject(PostsService).getPosts(undefined, true).then(() => true).catch(() => false);
};
