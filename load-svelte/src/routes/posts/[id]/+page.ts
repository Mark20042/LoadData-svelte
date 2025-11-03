import type { PageLoad } from './$types';

interface User {
	id: string;
	name: string;
	email: string;
}

interface Post {
	id: string;
	title: string;
	body: string;
	userId: string;
}

interface Comment {
	id: string;
	name: string;
	email: string;
	body: string;
}

export const load: PageLoad = async ({ params, fetch }) => {
	const postId = params.id;

	const [postResponse, commentResponse] = await Promise.all([
		fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`),
		fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
	]);

	if (!postResponse.ok || !commentResponse.ok) {
		throw new Error('Failed to fetch post data');
	}

	const post: Post = await postResponse.json();
	const comments: Comment[] = await commentResponse.json();

	const authorResponse = await fetch(`https://jsonplaceholder.typicode.com/users/${post.userId}`);
	if (!authorResponse.ok) {
		throw new Error('Failed to fetch author data');
	}
	const author: User = await authorResponse.json();
	return { post, comments, author };
};
