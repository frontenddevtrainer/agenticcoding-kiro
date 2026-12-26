# Requirements Document

## Introduction

This document specifies the requirements for `task-api`, a small in-memory REST API for managing tasks. It is implemented in plain JavaScript using only Node.js built-in modules (`node:http`, `node:test`). Source code lives in `src/` and tests in `test/`. The project exposes `npm start` and `npm test` scripts.

## Glossary

| Term | Definition |
|------|------------|
| **Task** | An in-memory record with three fields: `id` (auto-assigned integer), `title` (non-empty string), and `done` (boolean, defaults to `false`). |
| **Task Store** | The in-process array that holds all tasks for the lifetime of the server process. |
| **API** | The HTTP server built with `node:http` that handles task-related requests. |
| **Client** | Any HTTP client sending requests to the API. |

## Requirements

### Requirement 1: List All Tasks

**User Story:** As a client, I want to retrieve all tasks so that I can display them in my application.

#### Acceptance Criteria

1.1 WHEN the client sends `GET /tasks`, THE API SHALL respond with HTTP 200 and a JSON array containing every task currently in the Task Store.

1.2 WHEN the Task Store is empty and the client sends `GET /tasks`, THE API SHALL respond with HTTP 200 and an empty JSON array `[]`.

---

### Requirement 2: Create a Task

**User Story:** As a client, I want to create a new task so that I can track work items.

#### Acceptance Criteria

2.1 WHEN the client sends `POST /tasks` with a JSON body containing a non-empty `title` string, THE API SHALL create a Task with that title, `done` set to `false`, and a unique auto-incremented `id`, persist it in the Task Store, and respond with HTTP 201 and the created Task as JSON.

2.2 IF the client sends `POST /tasks` with a missing or empty `title`, THEN THE API SHALL respond with HTTP 400 and a JSON body `{"error": "title is required"}`.

2.3 IF the client sends `POST /tasks` with a body that is not valid JSON, THEN THE API SHALL respond with HTTP 400 and a JSON body `{"error": "invalid JSON"}`.

---

### Requirement 3: Update a Task

**User Story:** As a client, I want to update the `title` or `done` status of an existing task so that I can track progress.

#### Acceptance Criteria

3.1 WHEN the client sends `PATCH /tasks/:id` with a valid integer `id` matching an existing Task and a JSON body containing at least one of `title` (non-empty string) or `done` (boolean), THE API SHALL apply only the supplied fields to that Task and respond with HTTP 200 and the updated Task as JSON.

3.2 IF the client sends `PATCH /tasks/:id` where `:id` does not match any Task in the Task Store, THEN THE API SHALL respond with HTTP 404 and a JSON body `{"error": "task not found"}`.

3.3 IF the client sends `PATCH /tasks/:id` with a body that is not valid JSON, THEN THE API SHALL respond with HTTP 400 and a JSON body `{"error": "invalid JSON"}`.

3.4 IF the client sends `PATCH /tasks/:id` with an empty `title` string, THEN THE API SHALL respond with HTTP 400 and a JSON body `{"error": "title must not be empty"}`.

---

### Requirement 4: Route Not Found

**User Story:** As a client, I want a clear error when I request an unsupported route so that I know the endpoint does not exist.

#### Acceptance Criteria

4.1 WHEN the client sends a request to any path or method not matched by Requirements 1–3, THE API SHALL respond with HTTP 404 and a JSON body `{"error": "not found"}`.

---

### Requirement 5: Project Structure and Scripts

**User Story:** As a developer, I want a standard project layout and npm scripts so that I can start and test the server with familiar commands.

#### Acceptance Criteria

5.1 THE API SHALL be runnable via `npm start`, which starts the HTTP server.

5.2 THE API SHALL provide an `npm test` script that executes the test suite using `node:test`.

5.3 THE project SHALL place all source files under `src/` and all test files under `test/`.

5.4 THE project SHALL use only Node.js built-in modules (no third-party dependencies).
