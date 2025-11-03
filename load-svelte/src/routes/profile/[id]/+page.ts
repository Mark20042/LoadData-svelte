import type { PageLoad } from './$types';
import { error } from '@sveltejs/kit';

interface User {
	id: number;
	name: string;
	email: string;
	phone: string;
	website: string;
}

interface UserPost {
	id: number;
	title: string;
	body: string;
	userId: number;
}

export const load: PageLoad = async ({ fetch, params }) => {
	const userId = params.id;

	if (!userId || isNaN(Number(userId))) {
		throw error(400, 'Invalid user ID');
	}

	try {
		const userResponse = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);

		if (userResponse.status === 404) {
			throw error(404, 'User not found');
		}
		if (!userResponse.ok) {
			throw new Error('Failed to fetch user data');
		}

		const user: User = await userResponse.json();

		let posts: UserPost[] = [];
		try {
			const postsResponse = await fetch(
				`https://jsonplaceholder.typicode.com/posts?userId=${userId}`
			);
			if (postsResponse.ok) {
				posts = await postsResponse.json();
			} else {
				console.error('Failed to fetch user posts: ', postsResponse.status);
			}
		} catch (postError) {
			console.error('Failed to fetch user posts:', postError);
		}

		return { user, posts, hasPostsError: posts.length === 0 };
	} catch (fetchError) {
		if (fetchError instanceof Error && 'status' in fetchError) {
			throw fetchError;
		}
		console.error('Error fetching user data:', fetchError);
		throw error(500, 'Internal Server Error');
	}
};
