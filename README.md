# Portfolio

Personal portfolio for Kiran Kannur, set up as a small Next.js App Router project.

## Local development

```bash
npm install
npm run dev
```

## Production

```bash
npm run build
npm run start
```

## Structure

- `app/layout.js`: root layout and global metadata
- `app/page.js`: landing page
- `app/blog/page.js`: blog index
- `app/posts/fortanix-platform-systems/page.js`: article page
- `app/globals.css`: shared site styles
- `components/site-header.jsx`: responsive navigation

## Deploy to Vercel

This project is ready for Vercel with no custom config:

1. Import the `portfolio/` directory as the project root.
2. Vercel will run `npm install` and `npm run build`.
3. Vercel will detect Next.js automatically.
