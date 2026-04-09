import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { PartnersState } from '../interfaces/Partner';

const configInitial: PartnersState = {loading: true, partners: []}

export const PartnersStore = signalStore(
    { providedIn: 'root' },
    withState(configInitial),

    withMethods((partners)=>({
      setData(data: Partial<PartnersState>){
        patchState(partners, {...data})
      }
    }))
);
