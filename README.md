# Axioware — Company Website

The official website for [Axioware](https://axioware.tech), an AI solutions company based in Karachi, Pakistan. We build intelligent automation tools — Voice Agents, AI Chatbots, Machine Learning solutions, and more — to help businesses transform customer engagement.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** (build tool)
- **Tailwind CSS** + **shadcn/ui** (styling & components)
- **Framer Motion** (animations)
- **React Router v6** (routing)
- **React Hook Form** + **Zod** (forms & validation)

## Local Development

Requires Node.js 18+.

```sh
# Install dependencies
npm install

# Start dev server at http://localhost:8080
npm run dev
```

## Build & Deploy

```sh
# Production build (outputs to dist/)
npm run build

# Preview production build locally
npm run preview
```

Deployments are automated via GitHub Actions on every push to `main`. The workflow builds the project and syncs the `dist/` folder to AWS S3, then invalidates the CloudFront cache.

## Elis voice demo

Configure a dedicated ElevenLabs voice agent named Elis with a fictional chiropractic practice and demo-only booking actions. For local development, use `.env.local`. For production, use GitHub Actions repository variables.

- The homepage and chiropractor page share the configured public Elis demo agent. `VITE_ELIS_AGENT_ID` overrides its default ID. Set the production hostname allowlist and the call duration, daily call, and concurrency limits in ElevenLabs.
- For a private agent, set `VITE_ELIS_SESSION_ENDPOINT` to an existing credential endpoint. The site sends a `POST` and expects `{ "token": "..." }` with a short-lived ElevenLabs WebRTC token, or HTTP 429 when rate limited. This endpoint takes precedence over the public agent ID. Keep the ElevenLabs API key and private agent ID on the endpoint's server.
- `VITE_ELIS_MAX_DURATION_SECONDS`, `VITE_ELIS_MAX_ATTEMPTS` and `VITE_ELIS_RATE_WINDOW_SECONDS` default to 120 seconds and 3 attempts per 600 seconds. These limits apply in the browser. The agent or credential server must enforce production usage limits independently.

## Project Structure

```
src/
├── components/     # Reusable UI components
│   └── ui/         # shadcn/ui primitives
├── pages/          # Route-level page components
│   └── services/   # Individual service pages
├── hooks/          # Custom React hooks
└── assets/         # Static assets (images, logos)
```

## Contact

- Email: business@axioware.tech
- Phone: +92 325 8988683
- Location: Karachi, Pakistan
