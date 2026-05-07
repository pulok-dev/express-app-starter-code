# Express Starter App

A production-ready Express.js starter template built with TypeScript, featuring graceful shutdown handling, compression, CORS, and ESLint.

## Tech Stack

| Tool                                                                               | Version | Purpose                           |
| ---------------------------------------------------------------------------------- | ------- | --------------------------------- |
| [Express](https://expressjs.com/)                                                  | v5      | HTTP server framework             |
| [TypeScript](https://www.typescriptlang.org/)                                      | v6      | Type-safe JavaScript              |
| [tsx](https://tsx.is/)                                                             | v4      | TypeScript execution & watch mode |
| [dotenv](https://github.com/motdotla/dotenv)                                       | v17     | Environment variable loading      |
| [cors](https://github.com/expressjs/cors)                                          | v2      | Cross-Origin Resource Sharing     |
| [compression](https://github.com/expressjs/compression)                            | v1      | Gzip response compression         |
| [ESLint](https://eslint.org/) + [typescript-eslint](https://typescript-eslint.io/) | v10/v8  | Linting                           |
| [pnpm](https://pnpm.io/)                                                           | v10     | Package manager                   |

## Project Structure

```
.
├── src/
│   ├── app.ts        # Express app setup — middleware and routes
│   └── server.ts     # Server entry point — startup and graceful shutdown
├── .env              # Environment variables (not committed)
├── eslint.config.mjs # ESLint flat config
├── tsconfig.json     # TypeScript compiler options
└── package.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v22+
- [pnpm](https://pnpm.io/) v10+

### Installation

```bash
pnpm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
PORT=3000
NODE_ENV=development
```

### Running the Dev Server

```bash
pnpm dev
```

This starts the server using `tsx watch`, which automatically restarts on file changes.

### Linting

```bash
pnpm lint
```

## API Endpoints

| Method | Path | Description                                              |
| ------ | ---- | -------------------------------------------------------- |
| `GET`  | `/`  | Health check — returns `{ "message": "API is running" }` |
| `*`    | `*`  | 404 handler — returns `{ "message": "Not Found" }`       |

## Architecture

### `src/app.ts`

Configures the Express application with the following middleware stack (in order):

1. **cors** — Allows cross-origin requests from any origin.
2. **compression** — Gzips response bodies to reduce payload size.
3. **express.json** — Parses `application/json` request bodies.

### `src/server.ts`

Handles the server lifecycle:

- Loads environment variables via `dotenv`.
- Starts the HTTP server on the configured `PORT`.
- Registers OS signal handlers for graceful shutdown:

| Signal / Event       | Cause                                                   |
| -------------------- | ------------------------------------------------------- |
| `SIGTERM`            | Process manager (e.g. Docker, PM2) stopping the process |
| `SIGINT`             | `Ctrl+C` in the terminal                                |
| `uncaughtException`  | Unhandled synchronous error                             |
| `unhandledRejection` | Unhandled promise rejection                             |

On any of these events, the server calls `server.close()` to stop accepting new connections, waits for in-flight requests to complete, then exits cleanly.

## TypeScript Configuration

Key compiler options (`tsconfig.json`):

| Option                       | Value      | Effect                             |
| ---------------------------- | ---------- | ---------------------------------- |
| `module`                     | `nodenext` | Native ESM with Node.js resolution |
| `target`                     | `esnext`   | Compile to modern JavaScript       |
| `rootDir`                    | `./src`    | Source files directory             |
| `outDir`                     | `./dist`   | Compiled output directory          |
| `noUncheckedIndexedAccess`   | `true`     | Strict array/object index access   |
| `exactOptionalPropertyTypes` | `true`     | Strict optional property handling  |

## License

ISC
