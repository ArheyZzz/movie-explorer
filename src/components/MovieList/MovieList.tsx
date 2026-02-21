import './MovieList.css';

export default function MovieList({ children }: { children: React.ReactNode }) {
	return <ul className='movie-list-wrapper'>{children}</ul>;
}
