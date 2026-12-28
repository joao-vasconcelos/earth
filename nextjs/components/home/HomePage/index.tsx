/* * */

import { ProjectTimeline } from '@/components/home/ProjectTimeline';
import { Container } from '@/components/shared/Container';
import { Section } from '@/components/shared/Section';

import styles from './styles.module.css';

/* * */

export async function HomePage() {
	return (
		<Container>
			<Section paddingTop>

				<p className={styles.intro}>
					Welcome to my website — here you'll find a timeline of projects I've been doing. For me, technology is a tool to solve real-world problems, not as an end in itself.
				</p>

				<ProjectTimeline />

			</Section>
		</Container>
	);
}
