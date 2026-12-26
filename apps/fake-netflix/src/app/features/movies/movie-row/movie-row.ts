import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { ImageService } from '../../../shared/image.service';
import { Movie } from '../models/movies.interface';

@Component({
  selector: 'app-movie-row',
  imports: [],
  templateUrl: './movie-row.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MovieRow {
  title = input<string>('Trending')
  movies = input.required<Movie[]>()

  private readonly _imageService = inject(ImageService);
  

  getImageUrl(posterPath: string | null): string {
    return this._imageService.getImageUrl(posterPath);
  }

 }