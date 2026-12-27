/* * */

import { BlogListItem } from '@/components/blog/BlogListItem';
import { ProjectTimeline } from '@/components/home/ProjectTimeline';
import { Container } from '@/components/shared/Container';
import { Section } from '@/components/shared/Section';
import { getPublishedPosts } from '@/utils/posts.mjs';

import styles from './styles.module.css';

/* * */

async function getData() {
	const allPublishedPosts = getPublishedPosts();
	const allListedPosts = allPublishedPosts.filter(item => item.isListed);
	return allListedPosts;
}

/* * */

export async function BlogPage() {
	//

	//
	// A. Fetch data

	const posts = await getData();

	//
	// B. Render components

	return (
		<Container>
			<Section paddingTop>

				<p className={styles.intro}>
					Welcome to my website — here you'll find explorations of projects I've been doing. Normalmente em inglês, mas às vezes em português.
				</p>

				<ProjectTimeline />

				<section aria-labelledby="blog" className={styles.postsList}>
					<h2 id="blog">Blog</h2>
					{posts.map(item => (
						<BlogListItem
							key={item.slug}
							publishedAt={item.publishedAt}
							slug={item.slug}
							title={item.title}
						/>
					))}
				</section>

			</Section>
		</Container>
	);

	//
}
