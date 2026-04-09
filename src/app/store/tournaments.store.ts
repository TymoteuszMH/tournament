import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { TournamentsState } from '../interfaces/Tournament';

const configInitial:TournamentsState = {loading: true, tournaments: []}

export const TournamentsStore = signalStore(
    { providedIn: 'root' },
    withState(configInitial),

    withMethods((teams)=>({
      setData(data: Partial<TournamentsState>){
        patchState(teams, {...data})
      }
    }))
);
