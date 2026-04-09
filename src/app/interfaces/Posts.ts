export interface Post {
    id?: string,
    title: string,
    content: string,
    createdAt: string,
    visible: boolean,
}

export interface PostState {
    loading: boolean,
    size: number,
    posts: Post[],
    search: string,
    limit: number
}
