import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { FaqState } from '../interfaces/Faq';

const configInitial: FaqState = {loading: true, faqs:[]}

export const FaqStore = signalStore(
    { providedIn: 'root' },
    withState(configInitial),

    withMethods((faqs)=>({
        setData(data: Partial<FaqState>){
          patchState(faqs, {...data})
        }
    }))
);
