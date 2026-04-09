export interface Photo{
  url: string,
}

export interface Photos{
  [x: string]: Photo[]
}

export interface PhotoStore{
  loading: boolean,
  photos: Photos,
}
