import { Component, computed, inject } from '@angular/core';
import { Post } from '../../interfaces/Posts';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { toSignal } from '@angular/core/rxjs-interop';
import { PostPlaceholder } from "../placeholders/post-placeholder/post-placeholder";

@Component({
  selector: 'app-post',
  imports: [PostPlaceholder],
  templateUrl: './post.component.html',
  styleUrl: './post.component.scss'
})

/**
 * Strona postu
 */
export class PostComponent {

  /**
   * Aktywna ścieżka angular
   */
  readonly route = inject(ActivatedRoute);

  /**
   * Sanitizer
   */
  readonly sanitizer = inject(DomSanitizer);

  /**
   * Dane ze ścieżki
   */
  private data = toSignal(this.route.data);

  /**
   * Dane postu
   */
  post = computed<Post|null>(() => this.data()?.['post']);
}
