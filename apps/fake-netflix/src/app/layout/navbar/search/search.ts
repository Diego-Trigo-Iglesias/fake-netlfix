import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Movie } from '../../../features/movies/models/movies.interface';
import { MoviesService } from '../../../features/movies/movies.service';
import { ImageService } from './../../../shared/image.service';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { switchMap, debounceTime, distinctUntilChanged, of } from 'rxjs';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [DatePipe, FormsModule],
  templateUrl: './search.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchComponent {
  searchQuery = signal<string>('');
  movies = signal<Movie[]>([]);

  private readonly _router = inject(Router);
  private readonly _moviesService = inject(MoviesService);
  private readonly _imageService = inject(ImageService);

  constructor() {
    toObservable(this.searchQuery)
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        switchMap((query) => (query.trim() ? this._moviesService.searchMovie(query) : of({ results: [] }))),
        takeUntilDestroyed()
      )
      .subscribe(({ results }) => this.movies.set(results));
  }

  getImageUrl(posterPath: string | null): string {
    return this._imageService.getImageUrl(posterPath);
  }

  goToDetails(movieId: number): void {
    this._router.navigate(['/movies', movieId]);
    this._clearQuery();
  }

  private _clearQuery(): void {
    this.searchQuery.set('');
  }
}
