import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { PostState } from '../interfaces/Posts';

const configInitial:PostState = {loading: true, size: 0, posts: [], search: "", limit: 5}

export const PostsStore = signalStore(
    { providedIn: 'root' },
    withState(configInitial),

    withMethods((posts)=>({
      setData(data: Partial<PostState>){
        patchState<PostState>(posts, {...data});
      }
    }))
);
