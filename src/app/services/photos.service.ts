import { Photo, Photos } from './../interfaces/Photo';
import { inject, Injectable } from '@angular/core';
import { arrayRemove, arrayUnion, collection, doc, Firestore, getDocs, query, setDoc, updateDoc, where } from '@angular/fire/firestore';
import { deleteObject, getDownloadURL, getStorage, ref, uploadBytes } from '@firebase/storage';
import { PhotosStore } from '../store/photos.store';
import { randomIntFromInterval } from './utils';
import { SnackBarService } from './snack-bar.service';

@Injectable({
  providedIn: 'root'
})

/**
 * Serwis zdjęć
 */
export class PhotosService {
  /**
   * Firestore
   */
  readonly firestore = inject(Firestore);

  /**
   * Zapisane zdjęcia
   */
  readonly photosStore = inject(PhotosStore);

  /**
   * Snack bar
   */
  private snackBar = inject(SnackBarService);

  /**
   * Pobieranie wszystkich zdjęć
   */
  async getPhotos(): Promise<Photos>{
    return await getDocs(query(collection(this.firestore, "photos"), where("photos", "!=", []))).then((docs) => {
      const photos: Photos = {};
      docs.docs.forEach((doc) => { photos[doc.id] = [...doc.data()?.['photos']] as Photo[] })
      return photos;
    }).catch((e)=>{
      this.snackBar.show("Nie udało wczytać zdjęć.", "error")
      throw e;
    })
  }

  /**
   * Pobieranie wszystkich zdjęć
   */
  async getAllPhotos(){
    await getDocs(collection(this.firestore, "photos")).then((docs) => {
      const photos: Photos = {};
      docs.docs.forEach((doc) => {
        photos[doc.id] = [...doc.data()?.['photos']] as Photo[];
      })
      this.photosStore.setData({photos})
    }).catch((e)=>{
      this.snackBar.show('Nie udało wczytać zdjęcia.', "error")
      throw e;
    }).finally(() => this.photosStore.setData({loading: false}))
  }

  /**
   * Dodawanie nowego zdjęcia
   * @param {File[]} files nowe zdjęcie
   * @param {string} tournament nazwa turnieju do którego dodajemy zdjęcie
   */
  async addPhotos(files: File[], tournament: string){
    if(files.length < 1){
      this.snackBar.show('Nie udało wczytać zdjęcia.', "error")
      return;
    }

    this.photosStore.setData({
      loading: true
    })

    const urls: Photo[] = [];

    for (const file of files) {
      try {
        const storageRef = ref(getStorage(), `${tournament}/${new Date().getTime().toString()}${randomIntFromInterval(0, 10)}`);
        await uploadBytes(storageRef, file);
        await getDownloadURL(storageRef).then((url: string) => {
          urls.push({ url });
        });
      } catch (e) {
        console.log(e);
        this.snackBar.show(`Nie udało dodać zdjęcia: ${file.name}.`, "error")
      };
    }

    setDoc(doc(this.firestore, 'photos', tournament), {
      photos: arrayUnion(...urls)
    }).then(()=>{
      const newPhotos = this.photosStore.photos();
      newPhotos[tournament] = [...newPhotos[tournament], ...urls]
      this.photosStore.setData({
        photos: newPhotos
      })
      this.snackBar.show("Zdjęcia zostały dodane.")
    }).finally(()=>this.photosStore.setData({loading: false}))
  }

  /**
   * Usuwanie zdjęcia
   * @param {Photo} photo zdjęcie do usunięcia
   * @param {string} tournament typ turnieju zdjęcia do usunięcia
   */
  deletePhoto(photo: Photo, tournament: string){
    this.photosStore.setData({
      loading: true
    })

    updateDoc(doc(this.firestore, 'photos', tournament), {
      photos: arrayRemove(photo)
    }).then(()=>{
      deleteObject(ref(getStorage(), photo.url));
      const newPhotos = this.photosStore.photos();
      newPhotos[tournament] = newPhotos[tournament].filter(p => p.url != photo.url)
      this.photosStore.setData({
        photos: newPhotos
      })
      this.snackBar.show('Usunięto zdjęcie.')
    }).catch((e)=>{
      console.error(e)
      this.snackBar.show('Nie udało się usunąć zdjęcia.', "error")
    }).finally(()=>this.photosStore.setData({loading: false}));
  }
}
