// src/api/moviesApi.ts
import { moviesRequest } from './moviesClient';
import { ENDPOINTS } from '../config/moviesConfig';
import type {
	KPMovieFromApi,
	KPPopularResponse,
	KPSearchResponse,
	Movie,
	KPFilmDetails,
} from './moviesTypes';

// Нормализация "сырого" фильма из /top и /search
const mapMovie = (film: KPMovieFromApi): Movie => ({
	id: film.filmId,
	title: film.nameRu || film.nameEn || 'Без названия',
	year: film.year || null,
	rating: film.rating || null,
	posterUrl: film.posterUrl,
	previewUrl: film.posterUrlPreview,
});

// Получение популярных фильмов
export const getPopularMovies = async (
	page: number = 1
): Promise<{ movies: Movie[]; totalPages: number }> => {
	const data = await moviesRequest<KPPopularResponse>(ENDPOINTS.popular, {
		type: 'TOP_100_POPULAR_FILMS',
		page,
	});

	const movies = data.films.map(mapMovie);

	return {
		movies,
		totalPages: data.pagesCount,
	};
};

// Поиск фильмов по ключевому слову
export const getSearchMovies = async (
	query: string,
	page: number = 1
): Promise<{ movies: Movie[]; totalPages: number }> => {
	const data = await moviesRequest<KPSearchResponse>(ENDPOINTS.search, {
		keyword: query,
		page,
	});

	const movies = data.films.map(mapMovie);

	return {
		movies,
		totalPages: data.pagesCount,
	};
};

// 🔹 Детали фильма по ID (страница /movie/:id)
export const getMovieById = async (id: number): Promise<Movie> => {
	// /api/v2.2/films/{id} возвращает отдельный объект с деталями
	const data = await moviesRequest<KPFilmDetails>(ENDPOINTS.filmById(id));

	const movie: Movie = {
		id: data.kinopoiskId ?? id,
		title: data.nameRu || data.nameEn || data.nameOriginal || 'Без названия',
		year: data.year ? String(data.year) : null,
		rating:
			data.ratingKinopoisk != null
				? String(data.ratingKinopoisk)
				: data.ratingImdb != null
				? String(data.ratingImdb)
				: null,
		posterUrl: data.posterUrl,
		previewUrl: data.posterUrlPreview ?? data.posterUrl,
	};

	return movie;
};

// 🔹 Тип ответа для /api/v2.2/films (фильтрация по жанрам и др.)
type KPFilmsByFilterResponse = {
	items: KPMovieFromApi[];
	totalPages: number;
};

// 🔹 Фильмы по жанру (режим "genre")
export const getMoviesByGenre = async (
	genreId: number,
	page: number = 1
): Promise<{ movies: Movie[]; totalPages: number }> => {
	const data = await moviesRequest<KPFilmsByFilterResponse>(ENDPOINTS.byGenre, {
		page,
		genres: genreId,
		type: 'FILM', // опционально: только фильмы
		order: 'RATING', // опционально: сортировка по рейтингу
	});

	const movies = data.items.map(mapMovie);

	return {
		movies,
		totalPages: data.totalPages,
	};
};
