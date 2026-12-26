# Fake Netflix

Copia de la portada de Netflix hecha con Angular 22, Tailwind CSS y Nx. Muestra películas en tendencia, populares y resultados de búsqueda de [TMDB](https://www.themoviedb.org/).

## Uso

Requiere Node.js 22.22.3 o superior, o 24.15 o superior.

```sh
npm ci
npx nx serve fake-netflix
```

Sin configurar nada muestra películas de ejemplo. Para ver las reales, pon tu clave de la API de TMDB en `apps/fake-netflix/src/app/features/movies/movies.service.ts`, sin subirla al repositorio.

Para compilar: `npx nx build fake-netflix`.
