import { PostsService } from './../../services/posts.service';
import { Component, inject } from '@angular/core';
import { MatFormField, MatInputModule, MatLabel } from "@angular/material/input";
import { DomSanitizer } from '@angular/platform-browser';
import { MatCardHeader, MatCard, MatCardTitle, MatCardSubtitle, MatCardContent, MatCardActions } from "@angular/material/card";
import { MatButtonModule } from '@angular/material/button';
import { debounceTime, Subject } from 'rxjs';
import { PostsStore } from '../../store/posts.store';
import { SpinnerComponent } from "../elements/spinner.component";
import { SpaLinkDirective } from '../../directives/spa-link.directive';

@Component({
  selector: 'app-posts',
  imports: [MatFormField, MatLabel, MatInputModule, MatCardHeader, MatCard, MatButtonModule, MatCardTitle, MatCardSubtitle, MatCardContent, MatCardActions, SpinnerComponent, SpaLinkDirective],
  templateUrl: './posts.component.html',
  styleUrl: './posts.component.scss'
})
export class PostsComponent{
  /**
   * Dane postów
   */
  readonly postsStore = inject(PostsStore);

  /**
   * Serwis postów
   */
  readonly postsService = inject(PostsService);

  /**
   * Sanitizer
   */
  readonly sanitizer = inject(DomSanitizer);

  /**
   * Dane wyszukiwarki
   */
  searchInput = new Subject<string>();

  constructor(){
    this.searchInput.pipe(
      debounceTime(500)
    ).subscribe((searchTerm: string) => {
      this.postsStore.setData({search: searchTerm});
      this.postsService.getPosts();
    });
  }

  /**
   * Zmiana tekstu na html
   * @param {string} text dowolny tekst
   * @returns {SafeHtml} html z tekstu
   */
  stringToHTML(text: string){
    return this.sanitizer.bypassSecurityTrustHtml(text.length > 100 ? text.slice(0, 100) + "..." : text)
  }

  /**
   * Wpisywanie nazwy postu
   * @param {Event} event dane z inputa
   */
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.searchInput.next(filterValue)
  }
}
