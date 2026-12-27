import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { getPublishedPosts } from '../utils/posts.mjs';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const html = (path) => readFileSync(`out${path}index.html`, 'utf8');

for (const path of ['/', '/blog/', '/me/', '/isa/saaft/']) {
	assert.ok(html(path), `Missing page: ${path}`);
}
for (const post of getPublishedPosts()) {
	assert.ok(html(`/blog/${post.slug}/`), `Missing published post: ${post.slug}`);
}
for (const [source, destination] of [
	['/', '/blog/'],
	['/infrastructure/', '/blog/infrastructure/'],
	['/geobus/', '/blog/'],
	['/isa/', '/blog/'],
	['/work/', '/blog/'],
	['/work/alh/', '/blog/'],
]) {
	assert.ok(html(source).includes(`0;url=${basePath}${destination}`), `Missing static redirect: ${source}`);
}
assert.ok(html('/me/').includes(`src="${basePath}/_next/static/media/`), 'Missing prefixed image');
assert.ok(html('/blog/').includes(`href="${basePath}/blog/infrastructure/`), 'Missing prefixed blog link');
assert.ok(existsSync('out/404.html'));
assert.ok(!existsSync('out/api'), 'API routes must not be deployed');
const manifest = JSON.parse(readFileSync('out/manifest.webmanifest', 'utf8'));
assert.equal(manifest.start_url, `${basePath}/`);
for (const icon of manifest.icons) {
	assert.ok(icon.src.startsWith(`${basePath}/`));
	assert.ok(existsSync(`out${icon.src.slice(basePath.length)}`), `Missing manifest icon: ${icon.src}`);
}
console.log('Static export checks passed.');
