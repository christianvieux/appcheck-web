# AppCheck Web

AppCheck Web is the frontend for AppCheck.

AppCheck helps developers run smoke tests after a deploy. The web app is where users will manage projects, targets, test suites, and test results.

This folder contains the Vite React app.

## What You Need

- Node.js 20 or newer
- `npm`

## Setup

Run these commands from the `appcheck-web` folder.

1. Install the project packages:

    ```bash
    npm install
    ```

2. Start the dev server:

    ```bash
    npm run dev
    ```

3. Open the local URL shown in the terminal.

    Vite usually uses:

    ```text
    http://localhost:5173
    ```

## Project Tools

This starter app already includes:

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- TanStack Query
- Zod
- ESLint
- Prettier

## Useful Commands

Run the app:

```bash
npm run dev
```

Check for lint issues:

```bash
npm run lint
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## API

This frontend is meant to work with the AppCheck API.

Start the backend from the `appcheck-api` folder, then start this frontend.

Default local URLs:

- Frontend: `http://localhost:5173`
- Backend API: `http://127.0.0.1:8000`
- Backend docs: `http://127.0.0.1:8000/docs`

## Where To Start

- Main app file: `src/App.tsx`
- App entry file: `src/main.tsx`
- Global styles: `src/styles/global.css`
