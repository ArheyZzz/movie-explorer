// src/store/favoritesStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Movie } from '../api/moviesTypes';

interface FavoritesState {
	favorites: Movie[];

	addFavorite: (movie: Movie) => void;
	removeFavorite: (id: number) => void;
	toggleFavorite: (movie: Movie) => void;
	clearFavorites: () => void;
}

// Основной стор избранного с сохранением в localStorage
export const useFavoritesStore = create<FavoritesState>()(
	persist(
		(set, get) => ({
			favorites: [],

			// Добавить фильм
			addFavorite: movie =>
				set(state => {
					const exists = state.favorites.some(f => f.id === movie.id);
					if (exists) return state; // уже есть, ничего не меняем

					return {
						favorites: [...state.favorites, movie],
					};
				}),

			// Удалить фильм по id
			removeFavorite: id =>
				set(state => ({
					favorites: state.favorites.filter(f => f.id !== id),
				})),

			// Если есть — удалить, если нет — добавить
			toggleFavorite: movie => {
				const { favorites, removeFavorite, addFavorite } = get();
				const exists = favorites.some(f => f.id === movie.id);

				if (exists) {
					removeFavorite(movie.id);
				} else {
					addFavorite(movie);
				}
			},

			// Полная очистка
			clearFavorites: () => set({ favorites: [] }),
		}),
		{
			name: 'movie-favorites', // ключ в localStorage
		}
	)
);

// ===== Удобные хуки =====

// Весь список избранных фильмов
export const useFavorites = () => useFavoritesStore(state => state.favorites);

// Функция toggle(movie)
export const useToggleFavorite = () =>
	useFavoritesStore(state => state.toggleFavorite);

// Опциональный хук на один id (если где-то захочешь использовать)
export const useIsFavorite = (id: number) =>
	useFavoritesStore(state => state.favorites.some(movie => movie.id === id));
