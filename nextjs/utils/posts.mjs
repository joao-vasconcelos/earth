/* * */

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

/* * */

const POSTS_DIRECTORY = join(process.cwd(), 'content', 'posts');

/**
 * @typedef {object} Post
 * @property {string} content
 * @property {boolean} isListed
 * @property {string} publishedAt
 * @property {string} slug
 * @property {string} title
 */

/* * */

/**
 * @param {string} directory
 * @param {string} filename
 * @returns {Post | null}
 */
function readPost(directory, filename) {
	const source = readFileSync(join(directory, filename), 'utf8');
	const frontMatter = source.match(/^\uFEFF?---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/);
	if (!frontMatter) throw new Error(`Missing YAML front matter in ${filename}`);

	const metadata = parse(frontMatter[1]);
	if (metadata?.status !== 'published') return null;

	const slug = filename.slice(0, -3);
	if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
		throw new Error(`Invalid post filename: ${filename}. Use a lowercase, hyphen-separated slug.`);
	}
	if (typeof metadata.title !== 'string' || !metadata.title.trim()) {
		throw new Error(`Missing title in ${filename}`);
	}
	if (typeof metadata.publishedAt !== 'string' || !Number.isFinite(Date.parse(metadata.publishedAt))) {
		throw new Error(`Invalid publishedAt date in ${filename}`);
	}

	return {
		content: source.slice(frontMatter[0].length),
		isListed: metadata.isListed === true,
		publishedAt: metadata.publishedAt,
		slug,
		title: metadata.title,
	};
}

/** @returns {Post[]} */
export function getPublishedPosts(directory = POSTS_DIRECTORY) {
	return readdirSync(directory, { withFileTypes: true })
		.filter(entry => entry.isFile() && entry.name.endsWith('.md'))
		.map(entry => readPost(directory, entry.name))
		.filter(post => post !== null)
		.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt) || a.slug.localeCompare(b.slug));
}

/**
 * @param {string} slug
 * @returns {Post | undefined}
 */
export function getPublishedPost(slug) {
	return getPublishedPosts().find(post => post.slug === slug);
}
