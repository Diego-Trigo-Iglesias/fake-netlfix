import { Component, computed, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MoviesService } from './features/movies/movies.service';
import { HeroComponent } from './layout/hero/hero';
import { Navbar } from './layout/navbar/navbar';

@Component({
  imports: [RouterOutlet, HeroComponent, Navbar  ],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  private readonly _moviesService = inject(MoviesService);
  heroMovie = computed(()=> this._moviesService.selectedMovie()) 
  showButton = signal(false);


  constructor() {
    window.addEventListener('scroll', () => {
      this.showButton.set(window.scrollY > 100);
    });
  }

  goTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}