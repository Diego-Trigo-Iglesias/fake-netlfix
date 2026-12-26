import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Movie } from '../../../features/movies/models/movies.interface';
import { MoviesService } from '../../../features/movies/movies.service';
import { ImageService } from './../../../shared/image.service';
import { toObservable } from '@angular/core/rxjs-interop';
import { switchMap, debounceTime, distinctUntilChanged, catchError, of } from 'rxjs';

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
    effect(() => {
      // Convertimos la señal a observable para usar rxjs
      toObservable(this.searchQuery)
        .pipe(
          debounceTime(300), // Esperamos 300ms para no llamar en cada tecla
          distinctUntilChanged(), // Solo si cambia realmente
          switchMap(query => {
            if (!query.trim()) {
              // Si está vacío, devolvemos array vacío
              return of({ results: [] });
            }
            return this._moviesService.searchMovie(query)
              .pipe(
                catchError(() => of({ results: [] })) // En caso de error devolver vacío
              );
          })
        )
        .subscribe(result => {
          this.movies.set(result.results ?? []);
        });
    });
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
