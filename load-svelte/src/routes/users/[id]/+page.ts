import type { PageLoad } from './$types';

interface User {
	id: string;
	name: string;
	email: string;
	phone: string;
	website: number;
}

export const load: PageLoad = async ({ params, fetch }) => {
	const res = await fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`);

	if (!res.ok) {
		throw new Error('Failed to fetch user data');
	}

	const user: User = await res.json();
	return { user };
};
