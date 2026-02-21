// src/components/Header/Header.tsx
import './Header.css';
import { NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useFavorites } from '../../store/favoritesStore';
import { useFetchPopular, useResetMovies } from '../../store/moviesStore';
import SearchBar from '../SearchBar/SearchBar';
import FilterBar from '../FilterBar/FilterBar';
import ThemeToggle from '../ThemeToggle/ThemeToggle';

export default function Header() {
	const favorites = useFavorites();
	const fetchPopular = useFetchPopular();
	const resetMovies = useResetMovies();
	const navigate = useNavigate();

	const [filterKey, setFilterKey] = useState(0);

	const handleLogoClick = async () => {
		resetMovies();
		await fetchPopular(1);
		navigate('/');

		// сброс селекта: перемонтируем FilterBar
		setFilterKey(prev => prev + 1);
	};

	return (
		<header className='header'>
			<div className='header-container'>
				<button className='header-logo' onClick={handleLogoClick}>
					🎬 MovieExplorer
				</button>

				<nav className='header-nav'>
					<NavLink
						to='/'
						className={({ isActive }) =>
							isActive ? 'nav-link nav-link--active' : 'nav-link'
						}
						end
					>
						Home
					</NavLink>

					<NavLink
						to='/favorites'
						className={({ isActive }) =>
							isActive ? 'nav-link nav-link--active' : 'nav-link'
						}
					>
						Favorites
						{favorites.length > 0 && (
							<span className='favorites-count'>{favorites.length}</span>
						)}
					</NavLink>

					<FilterBar key={filterKey} />

					<ThemeToggle />
				</nav>

				<SearchBar />
			</div>
		</header>
	);
}
