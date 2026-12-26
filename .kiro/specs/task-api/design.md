# Design Document

## Overview

`task-api` is a single-process, in-memory REST API for tasks built with Node.js built-ins only. The server is created with `node:http`, routing is handled with a plain `if/else` chain, and the Task Store is a module-level array. No framework, no file I/O, no external packages.

**Key decisions:**

- In-memory store: a module-level array in `src/store.js`. Simpler than a Map; sequential IDs are good enough.
- Pure routing: `node:http` + URL parsing with `node:url`. No router library needed for three endpoints.
- JSON convention: every response sets `Content-Type: application/json`.
- Auto-increment IDs: a module-level counter incremented on each `POST`.

---

## Architecture

```mermaid
graph TD
  Client -->|HTTP| Server["src/server.js\n(node:http)"]
  Server --> Router["src/router.js\n(route dispatch)"]
  Router --> Handlers["src/handlers.js\n(request logic)"]
  Handlers --> Store["src/store.js\n(in-memory array)"]
```

`src/index.js` is the entry point: it creates the server and starts listening. `src/server.js` wires `node:http` to the router. All route logic lives in `src/handlers.js` backed by `src/store.js`.

---

## Components and Interfaces

### `src/store.js`

```js
// Exported interface
let tasks = [];          // Task[]
let nextId = 1;

function getAll()                     // → Task[]
function create(title)                // → Task
function update(id, { title, done })  // → Task | null
```

A Task object has the shape `{ id: number, title: string, done: boolean }`.

### `src/handlers.js`

```js
function listTasks(req, res)        // GET /tasks
function createTask(req, res)       // POST /tasks
function updateTask(req, res, id)   // PATCH /tasks/:id
```

Each handler reads the body (where needed), validates, calls the store, and writes the response.

### `src/router.js`

```js
function router(req, res)
```

Parses `req.url` with `node:url`, then dispatches:

| Method | Pathname pattern | Handler |
|--------|-----------------|---------|
| GET    | `/tasks`        | `listTasks` |
| POST   | `/tasks`        | `createTask` |
| PATCH  | `/tasks/:id`    | `updateTask` |
| *      | *               | 404 JSON |

### `src/server.js`

```js
function createServer()  // → http.Server
```

Creates and returns an `http.Server` with `router` as the request listener.

### `src/index.js`

Entry point. Calls `createServer().listen(PORT)`. `PORT` defaults to `3000` and can be overridden via the `PORT` environment variable.

---

## Data Models

```
Task {
  id:    number   // positive integer, auto-incremented, unique
  title: string   // non-empty
  done:  boolean  // defaults to false on creation
}
```

The store array is the single source of truth. Tasks are never persisted to disk.

---

## Error Handling

All errors are returned as `{ "error": "<message>" }` with the appropriate HTTP status:

| Situation | Status | Body |
|-----------|--------|------|
| Invalid JSON in request body | 400 | `{"error":"invalid JSON"}` |
| Missing or empty `title` on POST | 400 | `{"error":"title is required"}` |
| Empty `title` string on PATCH | 400 | `{"error":"title must not be empty"}` |
| Task id not found on PATCH | 404 | `{"error":"task not found"}` |
| Route not matched | 404 | `{"error":"not found"}` |

Body parsing errors are caught with a try/catch around `JSON.parse`. Validation is explicit (`typeof` and string length checks).

---

## Testing Strategy

Tests use `node:test` with the built-in `assert` module. Each test file imports `createServer`, starts the server on a random port (port `0`), runs assertions with `fetch` (available since Node 18), then closes the server.

Test files:

| File | Coverage |
|------|----------|
| `test/list-tasks.test.js` | Requirements 1.1, 1.2 |
| `test/create-task.test.js` | Requirements 2.1, 2.2, 2.3 |
| `test/update-task.test.js` | Requirements 3.1, 3.2, 3.3, 3.4 |
| `test/not-found.test.js` | Requirement 4.1 |

No property-based tests are warranted. The behavior is simple CRUD with straightforward input validation; example-based tests cover all acceptance criteria with higher clarity than generated inputs would.

## Correctness Properties

### Property 1: Task Store Consistency

For every successful `POST /tasks`, the returned task must appear in a subsequent `GET /tasks` response with the same `id`, `title`, and `done` values.

**Validates: Requirements 2.1, 1.1**

> Note: The remaining acceptance criteria are best covered by example-based tests. The API is simple CRUD with deterministic input validation; generated inputs would not reveal behavior beyond what the named examples already exercise.
