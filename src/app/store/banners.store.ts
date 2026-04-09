import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { BannersState } from '../interfaces/Banners';

const configInitial: BannersState = {
  loading: true,
  CS2: {light: [], dark: []},
  LoL: {light: [], dark: []}
}

export const BannersStore = signalStore(
    { providedIn: 'root' },
    withState(configInitial),

    withMethods((banners)=>({
      setData(data: Partial<BannersState>){
        patchState<BannersState>(banners, {...data});
      }
    }))
);
