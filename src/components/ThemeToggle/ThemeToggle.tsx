// src/components/ThemeToggle/ThemeToggle.tsx
import './ThemeToggle.css';
import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

export default function ThemeToggle() {
	// Лениво читаем тему из localStorage один раз при монтировании
	const [theme, setTheme] = useState<Theme>(() => {
		if (typeof window === 'undefined') return 'dark';
		const saved = localStorage.getItem('theme');
		return saved === 'light' || saved === 'dark' ? saved : 'dark';
	});

	// Синхронизируем тему с DOM и localStorage
	useEffect(() => {
		document.documentElement.setAttribute('data-theme', theme);
		localStorage.setItem('theme', theme);
	}, [theme]);

	const toggleTheme = () => {
		setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
	};

	return (
		<button
			className='theme-toggle'
			onClick={toggleTheme}
			aria-label='Toggle theme'
			type='button'
		>
			<div
				className={`toggle-circle ${theme === 'light' ? 'light' : 'dark'}`}
			/>
		</button>
	);
}
