// src/config/moviesConfig.ts

// Базовый URL для всех запросов к Kinopoisk API
export const BASE_URL = 'https://kinopoiskapiunofficial.tech';

// Пути к нужным эндпоинтам
export const ENDPOINTS = {
	popular: '/api/v2.2/films/top', // популярные фильмы
	search: '/api/v2.1/films/search-by-keyword', // поиск по ключевому слову
	filmById: (id: number | string) => `/api/v2.2/films/${id}`, // детали фильма

	// 🔹 фильмы по фильтрам (в т.ч. по жанрам)
	byGenre: '/api/v2.2/films',
};

// Чтение ключа из .env.local
export const API_KEY = import.meta.env.VITE_KINOPOISK_API_KEY;

// Общие заголовки для всех запросов
export const defaultHeaders = {
	'Content-Type': 'application/json',
	'X-API-KEY': API_KEY,
};
