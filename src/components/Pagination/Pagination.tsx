// src/components/Pagination/Pagination.tsx
import './Pagination.css';

interface PaginationProps {
	page: number;
	totalPages: number;
	onPageChange: (page: number) => void;
}

export default function Pagination({
	page,
	totalPages,
	onPageChange,
}: PaginationProps) {
	if (totalPages <= 1) return null; // если всего одна страница — ничего не показываем

	const handlePrev = () => {
		if (page > 1) onPageChange(page - 1);
	};

	const handleNext = () => {
		if (page < totalPages) onPageChange(page + 1);
	};

	// Простая логика отображения нескольких страниц вокруг текущей
	const createPageNumbers = () => {
		const pages: number[] = [];
		const start = Math.max(1, page - 2);
		const end = Math.min(totalPages, page + 2);

		for (let p = start; p <= end; p++) {
			pages.push(p);
		}

		return pages;
	};

	const pages = createPageNumbers();

	return (
		<div className='pagination'>
			<button
				type='button'
				className='pagination-btn'
				onClick={handlePrev}
				disabled={page === 1}
			>
				← Prev
			</button>

			{/* Первая страница + многоточие, если далеко */}
			{pages[0] > 1 && (
				<>
					<button
						type='button'
						className={`pagination-page ${
							page === 1 ? 'pagination-page--active' : ''
						}`}
						onClick={() => onPageChange(1)}
					>
						1
					</button>
					{pages[0] > 2 && <span className='pagination-dots'>...</span>}
				</>
			)}

			{/* Центральные страницы */}
			{pages.map(p => (
				<button
					key={p}
					type='button'
					className={`pagination-page ${
						p === page ? 'pagination-page--active' : ''
					}`}
					onClick={() => onPageChange(p)}
				>
					{p}
				</button>
			))}

			{/* Последняя страница + многоточие, если далеко */}
			{pages[pages.length - 1] < totalPages && (
				<>
					{pages[pages.length - 1] < totalPages - 1 && (
						<span className='pagination-dots'>...</span>
					)}
					<button
						type='button'
						className={`pagination-page ${
							page === totalPages ? 'pagination-page--active' : ''
						}`}
						onClick={() => onPageChange(totalPages)}
					>
						{totalPages}
					</button>
				</>
			)}

			<button
				type='button'
				className='pagination-btn'
				onClick={handleNext}
				disabled={page === totalPages}
			>
				Next →
			</button>
		</div>
	);
}
