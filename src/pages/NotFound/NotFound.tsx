// src/pages/NotFound/NotFound.tsx
import './NotFound.css';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

function NotFound() {
	const [count, setCount] = useState(5);
	const navigate = useNavigate();

	// таймер, только уменьшает счётчик
	useEffect(() => {
		const interval = setInterval(() => {
			setCount(prev => prev - 1);
		}, 1000);

		return () => clearInterval(interval);
	}, []);

	// отдельный эффект — следит за count и делает navigate
	useEffect(() => {
		if (count <= 0) {
			navigate('/');
		}
	}, [count, navigate]);

	return (
		<div className='not-found'>
			<div className='not-found-card'>
				<h2>Страница не найдена :(</h2>
				<span>
					Вы будете перенаправлены на главную через: <strong>{count}</strong>
				</span>
			</div>
		</div>
	);
}

export default NotFound;
