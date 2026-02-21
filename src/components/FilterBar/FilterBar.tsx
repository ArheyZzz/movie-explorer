// src/components/FilterBar/FilterBar.tsx
import './FilterBar.css';
import { useState } from 'react';
import { useFetchByGenre, useFetchPopular } from '../../store/moviesStore';

const GENRES = [
	{ id: 0, name: 'All' },
	{ id: 28, name: 'Action' },
	{ id: 12, name: 'Adventure' },
	{ id: 16, name: 'Animation' },
	{ id: 35, name: 'Comedy' },
	{ id: 80, name: 'Crime' },
	{ id: 18, name: 'Drama' },
	{ id: 14, name: 'Fantasy' },
	{ id: 27, name: 'Horror' },
	{ id: 10749, name: 'Romance' },
	{ id: 878, name: 'Sci-Fi' },
];

export default function FilterBar() {
	const [genre, setGenre] = useState<number>(0);

	const fetchByGenre = useFetchByGenre();
	const fetchPopular = useFetchPopular();

	const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
		const id = Number(e.target.value);
		setGenre(id);

		if (id === 0) {
			// All → возвращаемся к популярным
			fetchPopular(1);
		} else {
			// конкретный жанр
			fetchByGenre(id, 1);
		}
	};

	return (
		<div className='filter-select-wrapper'>
			<select className='filter-select' value={genre} onChange={handleSelect}>
				{GENRES.map(g => (
					<option key={g.id} value={g.id}>
						{g.name}
					</option>
				))}
			</select>
		</div>
	);
}
