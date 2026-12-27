## João.Earth

My personal website, built with Next.js and Markdown.

### Homepage projects

Edit `nextjs/content/projects.json` to add or change a project. Each entry needs a `title` and a short `description`. Projects appear in file order. Reorder the entries to change the timeline.

Both arrays are optional. Use `links` for one or more destinations and `media` for images or videos. Put local files in `nextjs/public/media/` and reference them from `/media/`.

```json
{
  "title": "Project name",
  "description": "What you built and who uses it.",
  "links": [
    { "label": "View project", "href": "https://example.com" }
  ],
  "media": [
    { "type": "image", "src": "/media/screenshot.jpg", "alt": "A view of the dashboard" },
    { "type": "video", "src": "/media/demo.mp4", "alt": "Dashboard walkthrough" }
  ]
}
```
