# Dark Eagle Website

Production-ready React SPA built with Vite, TypeScript, and Tailwind CSS. Platform-agnostic — deploy to Vercel, Docker, VPS, Nginx, or Cloudflare with identical output.

## Tech Stack

| Layer      | Technology            |
| ---------- | --------------------- |
| Build      | Vite 6                |
| Framework  | React 19 + TypeScript |
| Styling    | Tailwind CSS          |
| Animations | Framer Motion         |
| Routing    | React Router 7        |
| Data       | TanStack Query        |
| Forms      | React Hook Form + Zod |
| SEO        | React Helmet Async    |
| Icons      | Lucide React          |

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm 9+

### Install

```bash
pnpm install
```

### Development

```bash
pnpm dev
```

Opens at [http://localhost:5173](http://localhost:5173).

### Build

```bash
pnpm build
```

Output is written to `dist/`.

### Preview Production Build

```bash
pnpm preview
```

## Scripts

| Command          | Description                         |
| ---------------- | ----------------------------------- |
| `pnpm dev`       | Start development server            |
| `pnpm build`     | Type-check and build for production |
| `pnpm preview`   | Preview production build locally    |
| `pnpm lint`      | Run ESLint                          |
| `pnpm lint:fix`  | Auto-fix ESLint issues              |
| `pnpm format`    | Format code with Prettier           |
| `pnpm typecheck` | Run TypeScript compiler             |

## Project Structure

```
src/
├── app/           # Router, providers, layouts
├── pages/         # Route-level page components
├── sections/      # Lazy-loaded page sections
├── components/    # Reusable UI, shared, and animation components
├── hooks/         # Custom React hooks
├── services/      # API client and repositories
├── store/         # Global state (reserved, prefer local state)
├── lib/           # Config, SEO utilities, query client
├── assets/        # Static assets imported in code
├── styles/        # Global CSS
├── types/         # Shared TypeScript types
└── utils/         # Pure utility functions
```

## Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

| Variable        | Description                | Default                 |
| --------------- | -------------------------- | ----------------------- |
| `VITE_SITE_URL` | Canonical site URL for SEO | `https://darkeagle.dev` |
| `VITE_API_URL`  | API base URL               | `/api`                  |

## Deployment

The application is a standard SPA. Build once with `pnpm build`, then serve the `dist/` folder with any static file server.

### Vercel

1. Connect your repository to [Vercel](https://vercel.com).
2. Set framework preset to **Vite**.
3. Build command: `pnpm build`
4. Output directory: `dist`
5. Add environment variables from `.env.example`.

SPA routing is handled by `vercel.json` rewrites.

### Docker

Build and run:

```bash
docker build -t dark-eagle-website .
docker run -p 8080:80 dark-eagle-website
```

Visit [http://localhost:8080](http://localhost:8080).

### Ubuntu VPS + Nginx

1. Build locally or on the server:

```bash
pnpm install
pnpm build
```

2. Copy `dist/` to the server:

```bash
scp -r dist/* user@your-server:/var/www/dark-eagle/
```

3. Install Nginx:

```bash
sudo apt update && sudo apt install -y nginx
```

4. Create a site config at `/etc/nginx/sites-available/dark-eagle`:

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/dark-eagle;
    index index.html;

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml;

    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

5. Enable the site and reload:

```bash
sudo ln -s /etc/nginx/sites-available/dark-eagle /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

### Cloudflare Pages

1. Connect repository to Cloudflare Pages.
2. Build command: `pnpm build`
3. Build output directory: `dist`
4. Add a `_redirects` file or use Cloudflare's SPA fallback rule:

```
/* /index.html 200
```

## Performance

- Route-level code splitting via `React.lazy`
- Section-level lazy loading on the home page
- Manual chunk splitting for vendor, query, and motion libraries
- Tree-shaking via ES modules and Vite
- Accessible markup targeting WCAG AA

## SEO

- OpenGraph and Twitter Card meta tags via React Helmet Async
- JSON-LD structured data (Organization + WebPage)
- `public/robots.txt` and `public/sitemap.xml`
- Canonical URLs per page

## Code Quality

- ESLint with TypeScript and React Hooks rules
- Prettier with Tailwind CSS class sorting
- Husky pre-commit hooks with lint-staged

## License

Private — All rights reserved.
