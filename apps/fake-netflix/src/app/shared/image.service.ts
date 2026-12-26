import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root'
})
export class ImageService {

  private readonly IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
  private readonly DEFAULT_IMAGE = '/default-poster.svg';

  

  getImageUrl(posterPath: string | null): string {
  if (!posterPath) {
    return this.DEFAULT_IMAGE;
  }
  
  // Si la ruta es local (empieza con /mock-images), úsala directamente
  if (posterPath.startsWith('/mock-images/')) {
    return posterPath;
  }

  // Si es ruta TMDb, la normal
  return `${this.IMAGE_BASE_URL}${posterPath}`;
}

}