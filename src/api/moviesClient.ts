import { BASE_URL, defaultHeaders } from '../config/moviesConfig';
export async function moviesRequest<T>(
	endpoint: string,
	params: Record<string, string | number> = {}
): Promise<T> {
	// Собираем query-параметры
	const query = new URLSearchParams();

	Object.entries(params).forEach(([key, value]) => {
		query.append(key, String(value));
	});

	// Итоговый URL
	const url = `${BASE_URL}${endpoint}?${query.toString()}`;

	// Запрос
	const response = await fetch(url, {
		method: 'GET',
		headers: defaultHeaders,
	});

	if (!response.ok) {
		throw new Error(`API Error: ${response.status}`);
	}

	return response.json() as Promise<T>;
}
