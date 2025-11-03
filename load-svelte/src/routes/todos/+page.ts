import type { PageLoad } from './$types';

interface Todo {
	id: number;
	title: string;
	completed: boolean;
	userId: number;
}

export const load: PageLoad = async ({ fetch, depends }) => {
	depends('todos:list');

	const response = await fetch('https://jsonplaceholder.typicode.com/todos');

	if (!response.ok) {
		throw new Error('Failed to fetch todos');
	}

	const todos: Todo[] = await response.json();

	return { todos, lastUpdated: new Date().toISOString() };
};
