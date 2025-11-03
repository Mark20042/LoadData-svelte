import type { PageLoad } from './$types';

interface Todo {
	id: number;
	title: string;
	completed: boolean;
	userId: number;
}

interface User {
	id: number;
	name: string;
	email: string;
}

export const load: PageLoad = async ({ params, fetch, url, depends }) => {
	const TodoId = url.searchParams.get('id');
	depends('todo:${TodoId}');
	depends('todos:list');

	depends('url:${url.href}');

	const [todoResponse, userResponse] = await Promise.all([
		fetch(`https://jsonplaceholder.typicode.com/todos/${params.id}`),
		fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`)
	]);

	if (!todoResponse.ok || !userResponse.ok) {
		throw new Error('Failed to fetch todo data');
	}

	const todo: Todo = await todoResponse.json();
	const user: User = userResponse.ok
		? await userResponse.json()
		: { id: 1, name: 'Unknowns', email: '' };

	return { todo, user, lastUpdated: new Date().toISOString() };
};
