import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Movie } from '../../features/movies/models/movies.interface';
import { ImageService } from '../../shared/image.service';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent { 
  movie = input.required<Movie>();
  protected readonly images = inject(ImageService);
}