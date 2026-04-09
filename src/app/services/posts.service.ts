import { inject, Injectable } from '@angular/core';
import { PostsStore } from '../store/posts.store';
import { Post } from '../interfaces/Posts';
import { addDoc, collection, CollectionReference, deleteDoc, doc, endAt, endBefore, Firestore, getDoc, getDocs, limit, orderBy, query, startAfter, startAt, updateDoc, where } from '@angular/fire/firestore';
import { SnackBarService } from './snack-bar.service';

@Injectable({
  providedIn: 'root'
})

/**
 * Serwis postów
 */
export class PostsService {
  /**
   * Zapisane posty
   */
  readonly store = inject(PostsStore);

  /**
   * Firestore
   */
  readonly firestore = inject(Firestore);

  /**
   * Snack bar
   */
  private snackBar = inject(SnackBarService);

  constructor() { }

  /**
   * Pobieranie pojedyńczego postu
   * @param id id postu do pobrania
   * @returns {Post | null} zwraca pobrany post, jeśli nie istnieje to null
   */
  async getPost(id: string): Promise<Post | null>{
    return getDoc(doc(this.firestore, "posts", id)).then((res)=>{
      if(res.exists()){
        return res.data() as Post
      }
      return null;
    })
  }

  /**
   * Pobieranie postów
   * @param action akcja na postach
   * @param all zmienna czy ma pobrać wszystkie posty
   */
  async getPosts(action?: "next"|"prev"|"more", all?: boolean){
    this.store.setData({loading: true})
    const metadata = [];

    if(this.store.search())
      metadata.push(orderBy("title"), startAt(this.store.search()), endAt(this.store.search()+'\uf8ff'))
    else
      metadata.push(orderBy("createdAt"))

    if(this.store.limit())
      metadata.push(limit(this.store.limit()));

    if(action){
      if(action == "prev"){
        let id: string = this.store.posts()[0].id ?? "";
        metadata.push(endBefore(doc(this.firestore, "posts", id)))
      }else{
        let id: string = this.store.posts()[this.store.posts().length - 1].id ?? "";
        metadata.push(startAfter(doc(this.firestore, "posts", id)))
      }
    }

    if(!all)
      metadata.push(where("visible", "==", true))


    await getDocs<Post, Post>(query(collection(this.firestore, 'posts'), ...metadata) as CollectionReference<Post, Post>).then((val)=>{
      this.store.setData({
        posts: [...(action === 'more' ? this.store.posts() : []), ...val.docs.map(doc => ({id: doc.id, ...doc.data()}))],
        size: val.size
      })
    }).finally(()=>this.store.setData({loading: false}));
  }

  /**
   * Dodawanie posta
   * @param {Post} post dane posta
   */
  addPost(post: Post){
    this.store.setData({loading: true});
    addDoc(collection(this.firestore, "posts"), post).then((docRef) => {
      this.store.setData({
        loading: false,
        posts: [...this.store.posts(), {id: docRef.id, ...post}],
        size: this.store.size() + 1
      })
      this.snackBar.show('Dodano post.')
    }).catch((e)=>{
      this.snackBar.show('Nie udało się dodać posta.', "error")
      console.error(e)
    });
  }

  /**
   * Edycja posta
   * @param {string} id id posta do usunięcia
   * @param {Post} post zedytowane dane postu
   */
  updatePost(id: string, post: Post){
    this.store.setData({
      loading: true,
    });

    updateDoc(doc(this.firestore, "posts", id), {...post}).then(() => {
        this.store.setData({
          loading: false,
          posts: this.store.posts().map((p)=> p.id == id ? {...post, id} : p),
        })
        this.snackBar.show('Zmieniono posta.')
    }).catch((e)=>{
      this.snackBar.show('Nie udało się zedytować posta.', "error")
      console.error(e)
    });
  }

  /**
   * Usuwanie postu
   * @param {string} id id postu do usunięcia
   */
  deletePost(id: string){
      this.store.setData({
        loading: true,
      });

      deleteDoc(doc(this.firestore, "posts", id)).then(()=>{
        this.store.setData({
          loading: false,
          posts: this.store.posts().filter((post) => post.id !== id),
          size: this.store.size() - 1
        })
        this.snackBar.show('Post został usunięty.')
      }).catch((e)=>{
        this.snackBar.show('Nie udało się usunąć posta.', "error")
        console.error(e)
      });
  }
}
