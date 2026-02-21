// src/pages/Home/Home.tsx
import { useEffect } from 'react';
import { Link } from 'react-router-dom';

import {
	useFetchPopular,
	useMovies,
	useIsLoading,
	useError,
	useMode,
	useQuery,
	useTotalPages,
	usePage,
	useSearchMovies,
	useFetchByGenre,
	useSelectedGenreId,
} from '../../store/moviesStore';

import './Home.css';
import MovieList from '../../components/MovieList/MovieList';
import { useFavorites, useToggleFavorite } from '../../store/favoritesStore';
import Pagination from '../../components/Pagination/Pagination';

export default function Home() {
	const fetchPopular = useFetchPopular();
	const searchMovies = useSearchMovies();
	const fetchByGenre = useFetchByGenre();

	const movies = useMovies();
	const isLoading = useIsLoading();
	const error = useError();

	const toggleFavorite = useToggleFavorite();
	const favorites = useFavorites();

	const page = usePage();
	const totalPages = useTotalPages();
	const query = useQuery();
	const mode = useMode();
	const selectedGenreId = useSelectedGenreId();

	useEffect(() => {
		fetchPopular(1);
	}, [fetchPopular]);

	if (isLoading) {
		return <div>Loading...</div>;
	}

	if (error) {
		return <div>Error: {error}</div>;
	}

	const handlePageChange = (nextPage: number) => {
		if (nextPage < 1 || nextPage > totalPages) return;

		if (mode === 'popular') {
			fetchPopular(nextPage);
		} else if (mode === 'search') {
			searchMovies(query, nextPage);
		} else if (mode === 'genre' && selectedGenreId != null) {
			fetchByGenre(selectedGenreId, nextPage);
		}
	};

	return (
		<>
			<MovieList>
				{movies.map(movie => {
					// проверяем, находится ли этот фильм в избранном (БЕЗ хуков внутри map)
					const isFavorite = favorites.some(f => f.id === movie.id);

					// обработчик клика по сердечку
					const handleFavoriteClick = (
						e: React.MouseEvent<HTMLButtonElement>
					) => {
						e.preventDefault();
						e.stopPropagation();
						toggleFavorite(movie);
					};

					// 1) берём рейтинг из фильма, если null/undefined — делаем 0
					const rawRating = movie.rating ?? 0;
					// 2) приводим к числу
					const ratingNumber =
						typeof rawRating === 'string' ? parseFloat(rawRating) : rawRating;

					// 3) вычисляем класс
					const ratingClass =
						ratingNumber === 0
							? ''
							: ratingNumber < 5
							? 'low'
							: ratingNumber < 7
							? 'medium'
							: 'high';

					// 4) что показывать в кружочке
					const ratingLabel =
						ratingNumber === 0 ? 'NR' : ratingNumber.toFixed(1);

					return (
						<li key={movie.id} className='movie-card'>
							<Link className='movie-card-link' to={`/movie/${movie.id}`}>
								<img
									className='movie-card-poster'
									src={movie.posterUrl}
									alt={movie.title}
								/>

								{/* Рейтинг */}
								<span className={`movie-card-rating ${ratingClass}`}>
									{ratingLabel}
								</span>

								{/* Кнопка избранного поверх постера */}
								<button
									type='button'
									className={`movie-card-fav ${
										isFavorite ? 'movie-card-fav--active' : ''
									}`}
									onClick={handleFavoriteClick}
									aria-label={
										isFavorite
											? 'Удалить из избранного'
											: 'Добавить в избранное'
									}
								>
									{isFavorite ? '♥' : '♡'}
								</button>

								<span className='movie-card-title'>{movie.title}</span>
							</Link>
						</li>
					);
				})}
			</MovieList>

			<Pagination
				page={page}
				totalPages={totalPages}
				onPageChange={handlePageChange}
			/>
		</>
	);
}
