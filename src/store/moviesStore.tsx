// src/store/moviesStore.ts
import { create } from 'zustand';
import {
	getPopularMovies,
	getSearchMovies,
	getMovieById,
	getMoviesByGenre,
} from '../api/moviesApi';
import type { Movie } from '../api/moviesTypes';

type Mode = 'popular' | 'search' | 'genre';

interface MoviesState {
	movies: Movie[];
	isLoading: boolean;
	error: string | null;
	page: number;
	totalPages: number;
	query: string;
	mode: Mode;

	movieDetails: Movie | null;
	isDetailsLoading: boolean;
	detailsError: string | null;

	selectedGenreId: number | null;

	fetchPopular: (page?: number) => Promise<void>;
	searchMovies: (query: string, page?: number) => Promise<void>;
	fetchByGenre: (genreId: number, page?: number) => Promise<void>;
	fetchMovieById: (id: number) => Promise<void>;
	reset: () => void;
}

const useMoviesStore = create<MoviesState>(set => ({
	movies: [],
	isLoading: false,
	error: null,
	page: 1,
	totalPages: 1,
	query: '',
	mode: 'popular',

	movieDetails: null,
	isDetailsLoading: false,
	detailsError: null,

	selectedGenreId: null,

	fetchPopular: async (page = 1) => {
		set({
			isLoading: true,
			error: null,
			mode: 'popular',
			page,
			selectedGenreId: null,
		});

		try {
			const { movies, totalPages } = await getPopularMovies(page);

			set({
				movies,
				totalPages,
				isLoading: false,
			});
		} catch (error) {
			set({
				isLoading: false,
				error:
					error instanceof Error
						? error.message
						: 'Не удалось загрузить фильмы',
			});
		}
	},

	searchMovies: async (query, page = 1) => {
		set({
			isLoading: true,
			error: null,
			mode: 'search',
			query,
			page,
			selectedGenreId: null,
		});

		try {
			const { movies, totalPages } = await getSearchMovies(query, page);

			set({
				movies,
				totalPages,
				isLoading: false,
			});
		} catch (error) {
			set({
				isLoading: false,
				error:
					error instanceof Error
						? error.message
						: 'Не удалось загрузить фильмы',
			});
		}
	},

	// 🔹 фильмы по жанру
	fetchByGenre: async (genreId, page = 1) => {
		set({
			isLoading: true,
			error: null,
			mode: 'genre',
			page,
			selectedGenreId: genreId,
			query: '',
		});

		try {
			const { movies, totalPages } = await getMoviesByGenre(genreId, page);

			set({
				movies,
				totalPages,
				isLoading: false,
			});
		} catch (error) {
			set({
				isLoading: false,
				error:
					error instanceof Error
						? error.message
						: 'Не удалось загрузить фильмы по жанру',
			});
		}
	},

	fetchMovieById: async id => {
		set({
			isDetailsLoading: true,
			detailsError: null,
		});

		try {
			const movie = await getMovieById(id);

			set({
				movieDetails: movie,
				isDetailsLoading: false,
			});
		} catch (error) {
			set({
				isDetailsLoading: false,
				detailsError:
					error instanceof Error
						? error.message
						: 'Не удалось загрузить данные фильма',
			});
		}
	},

	reset: () => {
		set({
			movies: [],
			isLoading: false,
			error: null,
			page: 1,
			totalPages: 1,
			query: '',
			mode: 'popular',

			movieDetails: null,
			isDetailsLoading: false,
			detailsError: null,

			selectedGenreId: null,
		});
	},
}));

// селекторы
export const useMovies = () => useMoviesStore(s => s.movies);
export const useIsLoading = () => useMoviesStore(s => s.isLoading);
export const useError = () => useMoviesStore(s => s.error);
export const usePage = () => useMoviesStore(s => s.page);
export const useTotalPages = () => useMoviesStore(s => s.totalPages);
export const useQuery = () => useMoviesStore(s => s.query);
export const useMode = () => useMoviesStore(s => s.mode);
export const useSelectedGenreId = () => useMoviesStore(s => s.selectedGenreId);

export const useMovieDetails = () => useMoviesStore(s => s.movieDetails);
export const useIsDetailsLoading = () =>
	useMoviesStore(s => s.isDetailsLoading);
export const useDetailsError = () => useMoviesStore(s => s.detailsError);

// экшены
export const useFetchPopular = () => useMoviesStore(s => s.fetchPopular);
export const useSearchMovies = () => useMoviesStore(s => s.searchMovies);
export const useFetchByGenre = () => useMoviesStore(s => s.fetchByGenre);
export const useFetchMovieById = () => useMoviesStore(s => s.fetchMovieById);
export const useResetMovies = () => useMoviesStore(s => s.reset);
