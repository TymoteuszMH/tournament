import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { MatchesState } from '../interfaces/Match';

const configInitial:MatchesState = {
  loading: true,
  matches: [],
  currentMatches: []
}

export const MatchesStore = signalStore(
    { providedIn: 'root' },
    withState(configInitial),

    withMethods((matches)=>({
      setData(data: Partial<MatchesState>){
        patchState<MatchesState>(matches, {...data});
      }
    }))
);
