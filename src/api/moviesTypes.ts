// "Сырой" фильм из Kinopoisk API (как приходит в ответе для списков /top, /search)
export interface KPMovieFromApi {
	filmId: number;
	nameRu?: string;
	nameEn?: string;
	year?: string;
	rating?: string;
	posterUrl: string;
	posterUrlPreview: string;
}

// Детали фильма по ID (/api/v2.2/films/{id})
export interface KPFilmDetails {
	kinopoiskId: number;
	nameRu?: string;
	nameEn?: string;
	nameOriginal?: string;
	year?: number;
	ratingKinopoisk?: number | null;
	ratingImdb?: number | null;
	posterUrl: string;
	posterUrlPreview: string;
}

// Унифицированный тип фильма для приложения
export interface Movie {
	id: number;
	title: string;
	year: string | null;
	rating: string | null;
	posterUrl: string;
	previewUrl: string;
}

// Ответ API /top (популярные фильмы)
export interface KPPopularResponse {
	pagesCount: number;
	films: KPMovieFromApi[];
}

// Ответ API /search-by-keyword
export interface KPSearchResponse {
	pagesCount: number;
	films: KPMovieFromApi[];
}
