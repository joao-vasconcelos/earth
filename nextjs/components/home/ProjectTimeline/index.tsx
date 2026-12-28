import data from '@/content/projects.json';
import { staticContentUrl } from '@/utils/setup-static-links';
import { IconLink } from '@tabler/icons-react';

import { ProjectImage } from './ProjectImage';
import styles from './styles.module.css';

/* * */

interface Project {
	title: string
	tagline?: string
	description: string
	links?: { label: string, href: string, thumbnail?: boolean }[]
	media?: { type: string, src: string, alt: string }[]
}

const projects: Project[] = data;

/* * */

export function ProjectTimeline() {
	if (!projects.length) return null;
	return (
		<section className={styles.timeline} aria-labelledby="projects">
			<ol>
				{projects.map(project => <ProjectItem key={project.title} project={project} />)}
			</ol>
		</section>
	);
}

function ProjectItem({ project }: { project: Project }) {
	const { title, tagline, description, links = [], media = [] } = project;
	const textLinks = links.filter(link => !link.thumbnail);
	const thumbnails = links.filter(link => link.thumbnail);

	return (
		<li>
			<div className={styles.details}>
				<div>
					<h3>{title}</h3>
					{tagline && <p className={styles.tagline}>{tagline}</p>}
				</div>
				<p>{description}</p>
				{textLinks.length > 0 && (
					<div className={styles.links}>
						{textLinks.map(({ href, label }, index) => (
							<a key={index} href={staticContentUrl(href)} target="_blank">{label}</a>
						))}
					</div>
				)}
			</div>
			{(media.length > 0 || thumbnails.length > 0) && (
				<div className={styles.media}>
					{media.map(({ type, src, alt }) => type === 'video' ? (
						<video key={src} aria-label={alt} controls preload="metadata" src={staticContentUrl(src)} />
					) : (
						<ProjectImage key={src} alt={alt} src={staticContentUrl(src)} />
					))}
					{thumbnails.map(({ href, label }, index) => (
						<a key={index} className={styles.linkThumbnail} href={staticContentUrl(href)} target="_blank">
							<IconLink aria-hidden="true" size={20} />
							{label}
						</a>
					))}
				</div>
			)}
		</li>
	);
}
