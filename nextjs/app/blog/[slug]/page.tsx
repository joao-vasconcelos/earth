/* * */

import { PostPage } from '@/components/blog/PostPage';
import { getPublishedPosts } from '@/utils/posts.mjs';

/* * */

export const dynamicParams = false;

export async function generateStaticParams() {
	const posts = getPublishedPosts();
	return posts.map(({ slug }) => ({ slug }));
}

/* * */

interface Props {
	params: Promise<{ slug: string }>
}

/* * */

export default async function Post({ params }: Props) {
	const pageParams = await params;
	return <PostPage slug={pageParams.slug} />;
}
