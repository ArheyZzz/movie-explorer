import { HashRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Layout from './components/Layout/Layout';
import Home from './pages/Home/Home';
import Favorites from './pages/Favorites/Favorites';
import NotFound from './pages/NotFound/NotFound';
import MovieCard from './components/MovieCard/MovieCard';

function App() {
	return (
		<HashRouter>
			<Routes>
				<Route element={<Layout />}>
					<Route index element={<Home />} />
					<Route path='favorites' element={<Favorites />} />
					<Route path='movie/:id' element={<MovieCard />} />
					<Route path='*' element={<NotFound />} />
				</Route>
			</Routes>
		</HashRouter>
	);
}

export default App;
