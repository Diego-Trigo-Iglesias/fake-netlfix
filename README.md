# Fake Netflix

Copia de la portada de Netflix hecha con Angular 20, Tailwind CSS y Nx. Muestra películas en tendencia, populares y resultados de búsqueda de [TMDB](https://www.themoviedb.org/).

## Uso

```sh
npm ci
npx nx serve fake-netflix
```

Sin configurar nada muestra películas de ejemplo. Para ver las reales, pon tu clave de la API de TMDB en `apps/fake-netflix/src/app/features/movies/movies.service.ts`, sin subirla al repositorio.

Para compilar: `npx nx build fake-netflix`.
