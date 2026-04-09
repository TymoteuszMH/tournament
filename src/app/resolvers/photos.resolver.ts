import { ResolveFn } from '@angular/router';
import { PhotosService } from '../services/photos.service';
import { inject } from '@angular/core';
import { Photos } from '../interfaces/Photo';

/**
 * Resolver zdjęć, pobiera tylko turnieje ze zdjęciami
 * @returns {Photos} lista zdjęć
 */
export const photosResolver: ResolveFn<Photos> = async (route, state) => {
  return await inject(PhotosService).getPhotos();
};

/**
 * Resolver zdjęć, pobiera wszystkie turnieje
 * @returns {boolean} stan czy się udało
 */
export const adminPhotosResolver: ResolveFn<boolean> = async (route, state) => {
  return await inject(PhotosService).getAllPhotos().then(() => true).catch(()=>false);
};
