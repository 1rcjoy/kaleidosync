# Kaleidosync

**A WebGL music visualizer for the web.** Kaleidosync syncs shader-driven visuals to whatever you're listening to — your microphone, Audius, Radio Paradise, KEXP, and more — using realtime audio analysis that runs entirely in the browser, on any device.

Live at [www.kaleidosync.com](https://www.kaleidosync.com).

![](https://beta.kaleidosync.com/images/og.jpg)

## How it works

Kaleidosync began as a visualizer built on The Echo Nest's pre-computed track analysis (beats, tatums, bars, segments, sections) exposed through Spotify's audio-analysis API. It has since evolved past that into a suite of tooling for **realtime** audio analysis in the browser — no server-side processing, no pre-analysis required.

Version 10 introduces the infrastructure for a Web3-native, realtime creative coding platform: visualizers ("sketches") are GLSL fragment shaders with editable uniforms, rendered through a live editor, with support for multiple audio sources and features like auto-shuffle that rotates through visuals on a timer.

## Tech stack

- [Vue 3](https://vuejs.org) + [Pinia](https://pinia.vuejs.org) + [Vite](https://vitejs.dev)
- [TresJS](https://tresjs.org) / [Three.js](https://threejs.org) for WebGL rendering
- [`@wearesage`](https://www.npmjs.com/org/wearesage) packages for the shader editor, UI components, routing, and static serving
- Socket.IO for realtime communication with the API
- TypeScript + Sass

## Running it locally

### Prerequisites

- Node.js 24+ (the Docker image uses `node:24`)
- npm

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
```

| Variable | Purpose |
|----------|---------|
| `VITE_API_BASE_URL` | Base URL of the backend API |
| `VITE_SOCKET_URL` | Socket.IO server URL |
| `VITE_REOWN_PROJECT_ID` | [Reown](https://reown.com) (WalletConnect) project ID for Web3 auth |
| `VITE_OPENROUTER_API_KEY` | OpenRouter API key |
| `VITE_S3_BUCKET` | S3 bucket for static assets |
| `VITE_DEFAULT_AUTHENTICATED_VIEW` | Route to land on after auth (default `/visualizer`) |
| `VITE_SHUFFLE_INTERVAL_MS` | Auto-shuffle interval in milliseconds (default `60000`) |
| `PORT` | Port for the production server (default `2223`) |

> `VITE_*` variables are inlined into the client bundle at build time — never put values in them that shouldn't ship to the browser.

### 3. Start the dev server

```bash
npm run dev
```

The app runs at [http://localhost:5173](http://localhost:5173) with hot module replacement.

### Production build

```bash
npm run build   # outputs to dist/
npm start       # serves dist/ at http://localhost:2223
```

### Docker

The included `Dockerfile` builds and serves the production bundle. `VITE_*` values must be passed as build args since they're baked in at build time:

```bash
docker build \
  --build-arg VITE_API_BASE_URL=https://api.example.com \
  --build-arg VITE_SOCKET_URL=https://api.example.com \
  --build-arg VITE_REOWN_PROJECT_ID=... \
  -t kaleidosync .

docker run -p 2223:2223 kaleidosync
```
