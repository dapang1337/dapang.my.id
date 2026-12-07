# Daffa Nauval — Personal Portfolio

Personal portfolio website for **Daffa Nauval Hadi Pratama**, an Informatics graduate with interests in web development, systems, application security, and penetration testing.

The site presents selected work, technical skills, experience, and links to social profiles in a monochrome editorial layout.

## Tech Stack

- React
- TypeScript
- Vite
- CSS
- Lucide React

## Features

- Responsive editorial portfolio layout
- Black-and-white visual system
- Centered canvas with a maximum width of 1440px
- Sticky glass-effect navigation bar
- Responsive mobile navigation
- Interactive 4:5 photo stack with click and drag support
- Scroll-based section reveal animations
- Reduced-motion support
- Custom `404.html` page

## Getting Started

### Requirements

- Node.js 18 or newer
- npm

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

The site will be available at:

```text
http://localhost:5173
```

### Create a production build

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## Project Structure

```text
.
├── 404.html
├── index.html
├── package.json
├── src
│   ├── App.tsx
│   ├── main.tsx
│   ├── styles.css
│   └── vite-env.d.ts
└── tsconfig.app.json
```

## Personal Links

Update the placeholder links in `src/App.tsx` before publishing:

- LinkedIn: `https://www.linkedin.com/in/daffa-nauval`
- Instagram: `https://www.instagram.com/daffa.hxr`
- GitHub: replace the placeholder username
- Hack The Box: replace the placeholder profile ID
- TryHackMe: replace the placeholder username

## Photo Stack

Photo stack images are configured in `stackImages` inside `src/App.tsx`. Replace the image URLs with your own assets or hosted images before deployment.

## Deployment

The project produces a static Vite build in the `dist` directory. It can be deployed to GitHub Pages, Netlify, Vercel, Cloudflare Pages, or any static hosting provider.

For GitHub Pages, configure the deployment workflow or static hosting to publish the contents of `dist` after running `npm run build`.

## Docker (VPS)

The `Dockerfile` builds the site with Node and serves `dist` with nginx. Unknown paths return a real `404` status with the custom `404.html` page.

```bash
docker build -t dapang-portfolio .
docker run -d --name dapang-portfolio --restart unless-stopped -p 80:80 dapang-portfolio
```

To update after pushing changes:

```bash
git pull
docker build -t dapang-portfolio .
docker rm -f dapang-portfolio
docker run -d --name dapang-portfolio --restart unless-stopped -p 80:80 dapang-portfolio
```

For HTTPS, put a reverse proxy such as Caddy, Traefik, or nginx with Certbot in front of the container and publish the container on another port (for example `-p 8080:80`).

## License

This project is a personal portfolio. Contact the author before reusing its content, images, or personal information.
