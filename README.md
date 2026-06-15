# Crompton Fan AR Visualizer

A production-ready Next.js 15 AR-style camera visualizer for Crompton ceiling fans. It uses catalog PNG/JPG imagery only, removes light backgrounds at runtime, and renders the selected fan over the live WebRTC camera feed with React Three Fiber.

## Features

- Rear-camera WebRTC capture with graceful permission states
- Ceiling-region estimation from live video frames
- Smoothed placement marker and lightweight motion drift tracking
- Ceiling-fan-only catalog curated from the supplied Crompton PDF
- Drag, rotate, resize, reset, search, and switch fan models
- Zustand state for camera, ceiling position, selected fan, rotation, and scale
- Three.js render path designed so image planes can later be replaced with GLB models

## Local Development

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`. Camera access requires HTTPS on many mobile browsers, except for `localhost`. For physical mobile testing, deploy to HTTPS or use a trusted local tunnel.

## Production Build

```bash
pnpm build
pnpm start
```

## Deployment

This app is ready for Vercel or any Node-compatible host:

1. Push the project to a Git repository.
2. Import the repository in Vercel.
3. Use the default Next.js build settings.
4. Confirm the deployed URL uses HTTPS so mobile camera permission works.

## Future GLB Model Path

Fan rendering is isolated in `src/components/ar-canvas.tsx`. Replace `FanPlane` with a model component that loads a GLB via `useGLTF`, while keeping the Zustand placement state and UI unchanged.
