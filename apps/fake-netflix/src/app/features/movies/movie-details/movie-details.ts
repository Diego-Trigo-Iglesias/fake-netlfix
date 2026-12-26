import { DatePipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { MoviesService } from '../movies.service';
import { ImageService } from '../../../shared/image.service';

@Component({
  selector: 'app-movie-details',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './movie-details.html',
})
export class MovieDetails {
  movieId = input.required<string>();

  private readonly _router = inject(Router);
  private readonly _moviesService = inject(MoviesService);
  private readonly _imageService = inject(ImageService);

  movie = rxResource({
    params: () => this.movieId(),
    stream: ({ params }) => this._moviesService.getMovieById(params)
  });

  goBack(): void {
    this._router.navigate(['..']);
  }

  getImageUrl(posterPath: string | null): string {
    return this._imageService.getImageUrl(posterPath);
  }
}
