// src/pages/Favorites/Favorites.tsx
import './Favorites.css';
import MovieList from '../../components/MovieList/MovieList';
import { useFavorites, useToggleFavorite } from '../../store/favoritesStore';
import { Link } from 'react-router-dom';

export default function Favorites() {
	const favorites = useFavorites();
	const toggleFavorite = useToggleFavorite();

	if (favorites.length === 0) {
		return (
			<div className='favorites-empty'>
				<h1>Your favorites list is empty 💔</h1>
				<p>Add movies you like — they’ll appear here.</p>

				<Link className='favorites-back' to='/'>
					← Back to Home
				</Link>
			</div>
		);
	}

	return (
		<div className='favorites-page'>
			<h1>Your Favorite Movies ❤️</h1>

			<MovieList>
				{favorites.map(movie => {
					// обработчик сердечка
					const handleFavClick = (e: React.MouseEvent) => {
						e.preventDefault();
						e.stopPropagation();
						toggleFavorite(movie);
					};

					// === логика рейтинга такая же, как в Home ===
					const rawRating = movie.rating ?? 0;
					const ratingNumber =
						typeof rawRating === 'string' ? parseFloat(rawRating) : rawRating;

					const ratingClass =
						ratingNumber === 0
							? ''
							: ratingNumber < 5
							? 'low'
							: ratingNumber < 7
							? 'medium'
							: 'high';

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

								{/* Сердечко (в избранном по умолчанию) */}
								<button
									type='button'
									className='movie-card-fav movie-card-fav--active'
									onClick={handleFavClick}
								>
									♥
								</button>

								<span className='movie-card-title'>{movie.title}</span>
							</Link>
						</li>
					);
				})}
			</MovieList>
		</div>
	);
}
