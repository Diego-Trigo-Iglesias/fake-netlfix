import { Routes } from '@angular/router';

const moviesRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./movies').then((m) => m.Movies),
  },
  {
    path: ':movieId',
    loadComponent: () =>
      import('./movie-details/movie-details').then(
        (m) => m.MovieDetails
      ),
  },
];

export { moviesRoutes };
