## João.Earth

My personal website, built with Next.js and Markdown.

### Local development

Use Node.js 24 and npm:

```sh
cd nextjs
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Editing blog posts

Create or edit Markdown files in `nextjs/content/posts/`. The filename becomes the post's URL slug (for example, `my-post.md` becomes `/blog/my-post/`). Use lowercase words separated by hyphens.

Include YAML front matter at the top of the file:

```markdown
---
title: "My new post"
publishedAt: "2026-12-27T00:00:00.000Z"
status: published
isListed: true
---

Write the post here.
```

- `status: published` generates a public page. Use `status: draft` to omit the post from the site.
- `isListed: true` shows the post in the blog list. Published posts with `isListed: false` (or no listing flag) are accessible via their direct URLs.
- Posts are ordered by publication date, newest first. Use an ISO date or timestamp for `publishedAt`.
- Store images and other static assets in `nextjs/public/media/` and reference them in Markdown, e.g. `![Description](/media/photo.jpg)`. The build automatically adds the site's base path to root-relative Markdown links.
- Commit and push your edits to `production` to deploy the updated site. Files committed to the repository are not private, even if marked as drafts.

### Static production build

```sh
cd nextjs
npm ci
npm run test:posts
npm run build
npm run test:export
```

The deployable site is generated in `nextjs/out/`. It requires no server, CMS, or authentication credentials.

For a local preview of the exported site (requires Python 3):

```sh
python3 -m http.server 3000 --directory out
```

For a repository-subpath build, pass the same base path when building and verifying:

```sh
NEXT_PUBLIC_BASE_PATH=/earth SITE_URL=https://joao-vasconcelos.github.io/earth npm run build
NEXT_PUBLIC_BASE_PATH=/earth npm run test:export
```

### Deploy to GitHub Pages

1. In the [earth repository's Pages settings](https://github.com/joao-vasconcelos/earth/settings/pages), set **Build and deployment → Source** to **GitHub Actions**.
2. Commit and push this code to `production`. The workflow at `.github/workflows/pages.yml` builds, verifies, uploads, and deploys only `nextjs/out/`. It can also be started manually from the Actions tab with `production` selected.
3. For `joao.earth`, configure the custom domain in Pages settings and update the domain's DNS following [GitHub's instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Once configured, enforce HTTPS. If no custom domain is configured, the workflow uses the GitHub Pages repository URL and its `/earth` base path automatically.

GitHub Pages supplies the site URL and base path during the workflow. The default local build assumes a root-hosted site. Changing the domain/base path requires a rebuild.

### Static hosting limitations

- **Images:** Next.js runtime image optimization is disabled; assets are served directly.
- **Redirects:** Legacy redirects and the home redirect use HTML refresh and browser navigation with a link fallback. Pages cannot return the original custom HTTP 307/308 redirects. The existing hidden work and GeoBus pages continue to redirect.
- **Internationalization:** Portuguese remains the fixed locale. Any future request-based locale selection with cookies or headers, server actions, API handlers, or ISR would require a server or a static/client-side alternative.
- **External services:** Google Fonts are fetched at build time by Next.js; YouTube and externally hosted videos/PDFs still depend on their respective providers.
