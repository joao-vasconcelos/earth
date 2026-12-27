/* * */

import { Container } from '@/components/shared/Container';
import { Section } from '@/components/shared/Section';
import { markdownToHtml } from '@/utils/markdown-to-html';
import { DateTime } from 'luxon';
import { notFound } from 'next/navigation';
import { getPublishedPost } from '@/utils/posts.mjs';

import styles from './styles.module.css';

/* * */

async function getData(slug: string) {
	const post = getPublishedPost(slug);
	if (!post) return null;
	const content = await markdownToHtml(post.content || '');
	return { ...post, content };
}

/* * */

interface Props {
	slug: string
}

/* * */

export async function PostPage({ slug }: Props) {
	//

	//
	// A. Fetch data

	const postData = await getData(slug);

	if (!postData) notFound();

	//
	// A. Transform data

	const publishedAtString = DateTime.fromISO(postData?.publishedAt).toFormat('LLL yyyy');

	//
	// B. Render components

	return (
		<Container>
			<Section paddingTop>

				<div className={styles.headerWrapper}>
					<h1 className={styles.postTitle}>{postData.title}</h1>
					<p className={styles.publishedAt}>{publishedAtString}</p>
				</div>

				<div className={styles.postContent} dangerouslySetInnerHTML={{ __html: postData.content || '' }} />

			</Section>
		</Container>
	);

	//
}
