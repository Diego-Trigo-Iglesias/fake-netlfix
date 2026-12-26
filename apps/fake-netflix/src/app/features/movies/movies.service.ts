import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable, of, tap, catchError } from 'rxjs';
import { Movie, MovieResponse } from './models/movies.interface';
import { MOCK_MOVIE_RESPONSE } from './mocks/mock-movies';

@Injectable({ providedIn: 'root' })
export class MoviesService {

  movies = signal<Movie[]>([]);
  trendingMovies = signal<Movie[]>([]);
  selectedMovie = signal<Movie | null>(null);
  currentPage = signal<number>(1);
  hasMorePages = signal<boolean>(true);
  isLoading = signal<boolean>(false);

  private readonly _apiKey = 'xxxxx';
  private readonly _apiUrl = 'https://api.themoviedb.org/3';
  private readonly _http = inject(HttpClient);

  constructor() {
    this.getMovies();
    this.getTrending();
  }

getMovieById(movieId: string): Observable<Movie> {
  return this._http.get<Movie>(`${this._apiUrl}/movie/${movieId}?api_key=${this._apiKey}`)
    .pipe(
      catchError(() => {
        const fallback = MOCK_MOVIE_RESPONSE.results.find(movie => movie.id === +movieId);
        return of(fallback || MOCK_MOVIE_RESPONSE.results[0]);
      })
    );
}


  getTrending(): void {
    this._http
      .get<MovieResponse>(`${this._apiUrl}/trending/movie/day?api_key=${this._apiKey}`)
      .pipe(
        catchError(() => of(MOCK_MOVIE_RESPONSE)),
        tap((movies: MovieResponse) => this.trendingMovies.set(movies.results)),
        tap(() => this.setRandomMovie())
      )
      .subscribe();
  }

  getMovies(): void {
    this.isLoading.set(true);
    this._http
      .get<MovieResponse>(`${this._apiUrl}/movie/popular?api_key=${this._apiKey}&page=${this.currentPage()}`)
      .pipe(
        catchError(() => of(MOCK_MOVIE_RESPONSE)),
        tap((response) => {
          const currentMovies = this.movies();
          this.movies.set([...currentMovies, ...response.results]);
          this.hasMorePages.set(response.page < response.total_pages);
          this.currentPage.update((currentPage) => currentPage + 1);
          this.isLoading.set(false);
        })
      )
      .subscribe();
  }

  searchMovie(query: string): Observable<MovieResponse> {
    return this._http.get<MovieResponse>(`${this._apiUrl}/search/movie?api_key=${this._apiKey}&query=${encodeURIComponent(query)}`)
      .pipe(
        catchError(() => of(MOCK_MOVIE_RESPONSE))
      );
  }

  setRandomMovie(): void {
    const trendingLength = this.trendingMovies().length;
    if (trendingLength === 0) return;
    const randomIndex = this._getRandomInt(0, trendingLength);
    const randomMovie = this.trendingMovies()[randomIndex];
    this.selectedMovie.set(randomMovie);
  }

  private _getRandomInt(min = 0, max = 50): number {
    return Math.floor(Math.random() * (max - min)) + min;
  }
}
