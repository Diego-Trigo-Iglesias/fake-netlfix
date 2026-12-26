import { Component, computed, HostListener, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MoviesService } from './movies.service';
import { MovieRow } from './movie-row/movie-row';
import { MovieCard } from './movie-card/movie-card';

@Component({
  selector: 'app-movies',
  imports: [RouterLink, MovieCard, MovieRow ],
  templateUrl: './movies.html',
})
export class Movies {
  isLoading = computed(()=> this._moviesService.isLoading())
  hasMorePages = computed(() => this._moviesService.hasMorePages());
  
  private readonly _moviesService = inject(MoviesService);

  readonly movies = this._moviesService.movies;

  trendingMovies = computed(() => this._moviesService.trendingMovies());

  @HostListener('window:scroll')
  onScroll(): void {
    if (this.isLoading() || !this.hasMorePages()) { return; }

    const scrollPosition = window.innerHeight + window.scrollY;
    const scrollThreshold = document.documentElement.scrollHeight;

    if (scrollPosition >= scrollThreshold) {
      this._moviesService.getMovies();
    }
  }
}