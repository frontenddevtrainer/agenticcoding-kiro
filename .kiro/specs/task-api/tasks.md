# Implementation Plan

## Overview

Build a small in-memory REST API for tasks using only Node.js built-in modules. Source files go in `src/`, tests in `test/`. The server supports `GET /tasks`, `POST /tasks`, and `PATCH /tasks/:id`.

## Tasks

- [x] 1. Scaffold the project
  - [x] 1.1. Create `package.json` with `name: "task-api"`, `type: "module"`, `main: "src/index.js"`, and scripts `"start": "node src/index.js"` and `"test": "node --test"`
    _Requirements: 5.1, 5.2, 5.3, 5.4_
  - [x] 1.2. Create the directory structure: `src/` and `test/`
    _Requirements: 5.3_

- [ ] 2. Implement the Task Store
  - [ ] 2.1. Create `src/store.js` with a module-level `tasks` array and `nextId` counter; export `getAll()`, `create(title)`, and `update(id, fields)`
    _Requirements: 1.1, 2.1, 3.1_

- [ ] 3. Implement request handlers
  - [ ] 3.1. Create `src/handlers.js`; implement `listTasks(req, res)` — calls `store.getAll()` and writes HTTP 200 JSON array
    _Requirements: 1.1, 1.2_
  - [ ] 3.2. Implement `createTask(req, res)` — reads and parses request body, validates `title`, calls `store.create()`, writes HTTP 201; returns 400 on missing title or invalid JSON
    _Requirements: 2.1, 2.2, 2.3_
  - [ ] 3.3. Implement `updateTask(req, res, id)` — reads and parses request body, validates fields, calls `store.update()`, writes HTTP 200; returns 400 on empty title or invalid JSON, 404 when task not found
    _Requirements: 3.1, 3.2, 3.3, 3.4_

- [ ] 4. Implement router and server
  - [ ] 4.1. Create `src/router.js`; dispatch `GET /tasks`, `POST /tasks`, and `PATCH /tasks/:id` to the correct handler; return 404 JSON for all other routes
    _Requirements: 1.1, 2.1, 3.1, 4.1_
  - [ ] 4.2. Create `src/server.js` exporting `createServer()` that returns an `http.Server` using `router` as request listener
    _Requirements: 5.1_
  - [ ] 4.3. Create `src/index.js` as the entry point; call `createServer().listen(PORT)` where `PORT` defaults to `3000`
    _Requirements: 5.1_

- [ ] 5. Write tests
  - [ ] 5.1. Create `test/list-tasks.test.js` — tests for empty list (200 `[]`) and non-empty list after a POST
    _Requirements: 1.1, 1.2_
  - [ ] 5.2. Create `test/create-task.test.js` — tests for successful creation (201 with task body), missing title (400), and invalid JSON (400)
    _Requirements: 2.1, 2.2, 2.3_
  - [ ] 5.3. Create `test/update-task.test.js` — tests for successful update of `done` and `title` (200), unknown id (404), empty title (400), and invalid JSON (400)
    _Requirements: 3.1, 3.2, 3.3, 3.4_
  - [ ] 5.4. Create `test/not-found.test.js` — test for unmatched route returning 404 `{"error":"not found"}`
    _Requirements: 4.1_

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2"] },
    { "id": 1, "tasks": ["2.1"] },
    { "id": 2, "tasks": ["3.1", "3.2", "3.3"] },
    { "id": 3, "tasks": ["4.1", "4.2", "4.3"] },
    { "id": 4, "tasks": ["5.1", "5.2", "5.3", "5.4"] }
  ]
}
```

## Notes

- Tests start the server on port `0` so the OS assigns a free port; `fetch` calls use the assigned address.
- Each test file should close the server in an `after` hook to avoid port leaks between test runs.
- The store state is per-module. If tests import the store directly, reset it between test cases.
