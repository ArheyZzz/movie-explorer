// src/components/SearchBar/SearchBar.tsx
import './SearchBar.css';
import { useState } from 'react';
import { useSearchMovies, useFetchPopular } from '../../store/moviesStore';

export default function SearchBar() {
	const [value, setValue] = useState('');
	const searchMovies = useSearchMovies();
	const fetchPopular = useFetchPopular();

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();

		const query = value.trim();
		if (!query) {
			// если строка пустая — возвращаем популярные
			fetchPopular(1);
		} else {
			searchMovies(query, 1);
		}
	};

	return (
		<form className='searchbar' onSubmit={handleSubmit}>
			<input
				type='text'
				className='searchbar-input'
				placeholder='Search movies...'
				value={value}
				onChange={e => setValue(e.target.value)}
			/>

			<button type='submit' className='searchbar-btn'>
				🔍
			</button>
		</form>
	);
}
