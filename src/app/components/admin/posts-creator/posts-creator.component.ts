import {inject, Component, ViewChild, computed, Signal, signal} from '@angular/core';
import { PostsStore } from '../../../store/posts.store';
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { AddEditPostDialogComponent } from "./add-edit-post-dialog/add-edit-post-dialog.component";
import { MatDialog } from '@angular/material/dialog';
import { MatButtonModule } from "@angular/material/button";
import { Post } from '../../../interfaces/Posts';
import { MatIconModule } from "@angular/material/icon";
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormField, MatLabel } from "@angular/material/input";
import {MatPaginator, MatPaginatorModule, PageEvent} from '@angular/material/paginator';
import {MatSort, MatSortModule} from '@angular/material/sort';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { DialogComponent } from '../../dialog/dialog.component';
import { PostsService } from '../../../services/posts.service';
import { SpinnerComponent } from "../../elements/spinner.component";
import { MatMenuModule } from "@angular/material/menu";

@Component({
  selector: 'app-posts-creator',
  imports: [MatFormFieldModule, MatInputModule, MatTableModule, MatSortModule, MatPaginatorModule, MatButtonModule, MatTableModule, MatInputModule, MatFormFieldModule, MatPaginatorModule, MatSortModule, MatIconModule, MatProgressSpinnerModule, MatCardModule, MatCheckboxModule, FormsModule, MatFormField, MatLabel, MatPaginator, SpinnerComponent, MatMenuModule],
  templateUrl: './posts-creator.component.html',
  styleUrl: './posts-creator.component.scss'
})

/**
 * Tabela postów
 */
export class PostsCreatorComponent {
  /**
   * Dane postów
   */
  readonly postsStore = inject(PostsStore);

  /**
   * Serwis postów
   */
  readonly postsService = inject(PostsService)

  /**
   * Dialog dla edycji i usuwania
   */
  readonly dialog = inject(MatDialog);

  /**
   * Kolumny do wyświetlenia
   */
  displayedColumns: string[] = ['index', 'title', 'createdAt', 'visible', 'actions'];

  /**
   * Dane do tabeli
   */
  dataSource: Signal<MatTableDataSource<Post>> = computed(()=>{
    const source = new MatTableDataSource(this.postsStore.posts());
    source.paginator = this.paginator;
    source.sort = this.sort;
    return source
  });

  /**
   * Paginacja
   */
  @ViewChild(MatPaginator, { static: false })
  paginator!: MatPaginator;

  /**
   * Sortowanie
   */
  @ViewChild(MatSort, { static: false })
  sort!: MatSort;

  /**
   * Obecny indeks strony
   */
  pageIndex = signal(0);

  /**
   * Liczba el. na stronie
   */
  pageSize = signal(5);

  /**
   * otwieranie formularza dodawania / edycji postu
   * @param {Post} data dane postu do edycji
   */
  openForm(data?: Post){
    this.dialog.open(AddEditPostDialogComponent, {data: data}).afterClosed().subscribe((result:Post) => {
      if(result){
        if(!data?.id)
          this.postsService.addPost(result);
        else
          this.postsService.updatePost(data.id, result);
      }
    });
  }

  /**
   * Otwieranie dialogu usuwania postu, usuwanie po zgodzie
   * @param {string} id id postu do usunięcia
   */
  openDelete(id: string){
    this.dialog.open(DialogComponent, {data: {title: "Jesteś pewien?", message: "Nie będzie można tego przywrócić"}}).afterClosed().subscribe((res: boolean)=>{
      if(res)
        this.postsService.deletePost(id);
    })
  }

  /**
   * zastosowanie filtru przy wpisywaniu
   * @param {Event} event
   */
  applyFilter(event: Event) {
    this.postsStore.setData({
      search: (event.target as HTMLInputElement).value
    });

    this.postsService.getPosts(undefined, true);

    if (this.dataSource().paginator) {
      this.dataSource().paginator?.firstPage();
    }
  }

  /**
   * zmiana strony / wielkości strony
   * @param {PageEvent} e event zmiany
   */
  handlePageChange(e: PageEvent){
    this.pageIndex.set(e.pageIndex);
    this.pageSize.set(e.pageSize);

    if(e.pageIndex === e.previousPageIndex && e.pageSize !== this.postsStore.size()){
      this.postsStore.setData({limit: e.pageSize})
      this.postsService.getPosts(undefined, true);
    }
    else if(!e.previousPageIndex || e.pageIndex > e.previousPageIndex)
      this.postsService.getPosts("next", true);
    else if(e.previousPageIndex && e.pageIndex < e.previousPageIndex)
      this.postsService.getPosts("prev", true);
  }
}
