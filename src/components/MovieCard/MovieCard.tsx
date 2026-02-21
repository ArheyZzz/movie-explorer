// src/components/MovieCard/MovieCard.tsx
import './MovieCard.css';
import {
	useMovieDetails,
	useIsDetailsLoading,
	useDetailsError,
	useFetchMovieById,
} from '../../store/moviesStore';
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

export default function MovieCard() {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();

	const movie = useMovieDetails();
	const isLoading = useIsDetailsLoading();
	const error = useDetailsError();
	const fetchMovieById = useFetchMovieById();

	useEffect(() => {
		if (id) {
			void fetchMovieById(Number(id));
		}
	}, [id, fetchMovieById]);

	if (!id) {
		return <div className='movie-details-page'>Movie ID is missing</div>;
	}

	if (isLoading) {
		return (
			<div className='movie-details-page'>
				<div className='movie-details-card'>
					<div className='movie-details-skeleton' />
					<div className='movie-details-body'>
						<div className='skeleton-line title' />
						<div className='skeleton-line' />
						<div className='skeleton-line' />
					</div>
				</div>
			</div>
		);
	}

	if (error || !movie) {
		return (
			<div className='movie-details-page'>
				<button className='back-btn' onClick={() => navigate(-1)}>
					← Назад
				</button>
				<div>Не удалось загрузить фильм</div>
			</div>
		);
	}

	const { title, year, rating, posterUrl } = movie;

	const imgUrl = posterUrl || '/no-poster.png';
	const numericRating =
		typeof rating === 'number' ? rating : rating ? Number(rating) : null;

	const description =
		'Описание этого фильма пока не загружено из API. ' +
		'В финальной версии здесь будет синопсис и дополнительные детали.';

	return (
		<div className='movie-details-page'>
			<button className='back-btn' onClick={() => navigate(-1)}>
				← Назад
			</button>

			<div className='movie-details-card'>
				<img className='movie-details-poster' src={imgUrl} alt={title} />

				<div className='movie-details-body'>
					<h1 className='movie-details-title'>{title}</h1>

					<div className='movie-details-meta-row'>
						{numericRating !== null && !Number.isNaN(numericRating) && (
							<span className='badge rating'>
								⭐ {numericRating.toFixed(1)}
							</span>
						)}
						{year && <span className='badge year'>{year}</span>}
						<span className='badge id'>ID: {id}</span>
					</div>

					<section className='movie-details-section'>
						<h2>Описание</h2>
						<p>{description}</p>
					</section>

					<section className='movie-details-section'>
						<h2>Дополнительная информация</h2>
						<ul className='movie-details-extra'>
							{numericRating !== null && !Number.isNaN(numericRating) && (
								<li>
									<strong>Рейтинг:</strong> {numericRating.toFixed(1)}
								</li>
							)}
							{year && (
								<li>
									<strong>Год:</strong> {year}
								</li>
							)}
							<li>
								<strong>ID фильма:</strong> {id}
							</li>
							<li>
								<strong>Источник данных:</strong> Kinopoisk API
							</li>
						</ul>
					</section>
				</div>
			</div>
		</div>
	);
}
