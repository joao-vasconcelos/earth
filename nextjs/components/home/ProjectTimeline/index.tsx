import data from '@/content/projects.json';
import { staticContentUrl } from '@/utils/setup-static-links';

import { ProjectImage } from './ProjectImage';
import styles from './styles.module.css';

/* * */

interface Project {
	title: string
	description: string
	links?: { label: string, href: string }[]
	media?: { type: string, src: string, alt: string }[]
}

const projects: Project[] = data;

/* * */

export function ProjectTimeline() {
	if (!projects.length) return null;

	return (
		<section className={styles.timeline} aria-labelledby="projects">
			<h2 id="projects">Projects</h2>
			<ol>
				{projects.map(project => (
					<li key={project.title}>
						<div className={styles.details}>
							<h3>{project.title}</h3>
							<p>{project.description}</p>
							{project.links?.length ? (
								<div className={styles.links}>
									{project.links.map(link => (
										<a key={link.href} href={staticContentUrl(link.href)}>{link.label}</a>
									))}
								</div>
							) : null}
						</div>
						{project.media?.length ? (
							<div className={styles.media}>
								{project.media.map(({ type, src, alt }) => type === 'video' ? (
									<video key={src} aria-label={alt} controls preload="metadata" src={staticContentUrl(src)} />
								) : (
									<ProjectImage key={src} alt={alt} src={staticContentUrl(src)} />
								))}
							</div>
						) : null}
					</li>
				))}
			</ol>
		</section>
	);
}
