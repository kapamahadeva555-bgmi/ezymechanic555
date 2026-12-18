# EZYMECHANIC

> **Your Vehicle. Our Responsibility.**

Foundation web application for **EZYMECHANIC**, built with React, TypeScript, Vite, Tailwind CSS, React Router, and Lucide React.

## Project Structure

```text
src/
  assets/       # Brand marks and static visual assets
  components/   # Reusable UI primitives (Header, Footer, Button, ServiceCard)
  context/      # Global React context providers
  hooks/        # Custom React hooks (scroll tracking, app context)
  layouts/      # Application shell layouts (MainLayout)
  pages/        # Routed pages (HomePage placeholder & route placeholders)
  services/     # Firebase-ready configuration and platform status stubs
  styles/       # Design tokens, theme variables, and global Tailwind CSS
```

## Getting Started

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run lint
npm run build
```

## Future Firebase Integration

Copy `.env.example` to `.env.local` and provide your `VITE_FIREBASE_*` keys when activating Firebase services in `src/services/firebase.ts`. Never commit `.env.local` or secret keys.
