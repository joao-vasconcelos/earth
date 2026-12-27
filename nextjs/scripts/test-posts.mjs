import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { getPublishedPosts } from '../utils/posts.mjs';

function withPosts(files, callback) {
	const directory = mkdtempSync(join(tmpdir(), 'earth-posts-'));
	try {
		for (const [filename, source] of Object.entries(files)) {
			writeFileSync(join(directory, filename), source);
		}
		callback(directory);
	} finally {
		rmSync(directory, { recursive: true, force: true });
	}
}

function post(title, date, isListed = true) {
	return `---\ntitle: "${title}"\npublishedAt: "${date}"\nstatus: published\nisListed: ${isListed}\n---\n\n# Content\n`;
}

test('published Markdown posts are sorted newest first and respect visibility', () => {
	withPosts({
		'older.md': post('Older', '2020-04-27'),
		'newer.md': post('Newer', '2025-05-01', false),
		'draft.md': '---\nstatus: draft\n---\nUnfinished',
		'not-published.md': '---\ntitle: Pending\n---\nUnfinished',
		'notes.txt': 'Not a post',
	}, (directory) => {
		const posts = getPublishedPosts(directory);
		assert.deepEqual(posts.map(({ slug }) => slug), ['newer', 'older']);
		assert.deepEqual(posts.map(({ isListed }) => isListed), [false, true]);
		assert.equal(posts[0].title, 'Newer');
		assert.equal(posts[0].content, '\n# Content\n');
	});
});

test('missing isListed is unlisted, matching the existing blog behavior', () => {
	withPosts({
		'unlisted.md': '---\ntitle: Unlisted\npublishedAt: 2025-05-01\nstatus: published\n---\nContent',
	}, (directory) => {
		assert.equal(getPublishedPosts(directory)[0].isListed, false);
	});
});

test('invalid published metadata fails with the source filename', () => {
	withPosts({ 'broken.md': post('Broken', 'not-a-date') }, (directory) => {
		assert.throws(() => getPublishedPosts(directory), /Invalid publishedAt date in broken\.md/);
	});
});
