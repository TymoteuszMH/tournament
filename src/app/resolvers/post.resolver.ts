import { ResolveFn } from '@angular/router';
import { Post } from '../interfaces/Posts';
import { inject } from '@angular/core';
import { SeoService } from '../services/seo.service';
import { getPostPageSeo } from '../seo/post';
import { PostsService } from '../services/posts.service';

/**
 * Resolver pojedyńczego posta, szuka posta, dodaje SEO i zwraca posta
 * @returns {Post | null} posta jeśli istnieje
 */
export const postResolver: ResolveFn<Post | null> = async (route, state) => {
  const postsService = inject(PostsService);
  const seoService = inject(SeoService);

  const post = await postsService.getPost(route.params["id"]);

  if (!post) {
    return null;
  }

  seoService.setSeoData(getPostPageSeo(post.title, post.content, post.id));
  
  return post;
};
