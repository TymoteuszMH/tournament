import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { PhotoStore } from '../interfaces/Photo';

const configInitial: PhotoStore = {loading: true, photos: {}}

export const PhotosStore = signalStore(
    { providedIn: 'root' },
    withState(configInitial),

    withMethods((photos)=>({
      setData(data: Partial<PhotoStore>){
        patchState(photos, {...data})
      },
    }))
);
