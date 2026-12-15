# OpenSwap

A Vite vanilla JavaScript frontend and an Express backend for running Chat Completions and Responses demos.

## Layout

- `frontend/` contains the HTML, JavaScript, CSS, and Vite configuration.
- `backend/` contains the Express server, model demos, environment setup, and hints.
- The root package manages dependencies and development scripts for both directories.

## Setup

1. Install Node.js 20.19+ or 22.12+.
2. Run `npm install` from the project root.
3. Copy `backend/.env.example` to `backend/.env` if needed. Set `AI_KEY`, `AI_MODEL`, and `AI_URL` there.
4. Run `npm run dev` from the project root and open the Vite URL printed in the terminal.

The API key stays on the backend. Keep `backend/.env` out of version control. Set `PORT` in that file to change the backend port from 3001.

## Demo routes

- `POST /api/chat-completions` runs the Chat Completions demo.
- `POST /api/responses` runs the Responses demo.

The demos use prompts defined in the backend model files and print model replies in the server terminal. The routes return a JSON status to the frontend.

## Production build

Run `npm run build`, then `npm start` from the project root. Express serves the built frontend at the backend port.

The starter has no authentication or rate limiting. Add both before exposing the API publicly, since requests can incur model charges.
