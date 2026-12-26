# Implementation Plan: Hello World CLI

## Overview

Build a single-file Node.js CLI (`cli.js`) that prints a greeting. Tasks flow from implementation through unit tests to integration tests, finishing with a full test run.

## Tasks

- [ ] 1. Create `cli.js` with `parseName` and `buildGreeting` functions
  - Implement `parseName(argv)` to scan for `--name` and return a string, `null`, or `undefined` per the design contract
  - Implement `buildGreeting(name)` to return `"Hello, World!"` for falsy input and `"Hello, <name>!"` otherwise
  - Add the entry-point logic: call `parseName`, handle the `undefined` error case (stderr + exit 1), then print the greeting and exit 0
  - _Requirements: 1.1, 1.2, 2.1, 2.2, 3.1, 3.2_

- [ ] 2. Write unit tests for `parseName`
  - Test: flag absent → `null`
  - Test: `--name Alice` → `"Alice"`
  - Test: `--name ""` → `""`
  - Test: `--name` with no following token → `undefined`
  - _Requirements: 1.1, 2.1, 3.1, 3.2_

- [ ] 3. Write unit tests for `buildGreeting`
  - Test: `buildGreeting(null)` → `"Hello, World!"`
  - Test: `buildGreeting("")` → `"Hello, World!"`
  - Test: `buildGreeting("Alice")` → `"Hello, Alice!"`
  - _Requirements: 1.1, 2.1, 3.1_

- [ ] 4. Write integration tests for the CLI process
  - Spawn `node cli.js` with no args, assert stdout is `"Hello, World!\n"` and exit code is `0`
  - Spawn `node cli.js --name Alice`, assert stdout is `"Hello, Alice!\n"` and exit code is `0`
  - Spawn `node cli.js --name`, assert exit code is `1` and stderr contains an error message
  - _Requirements: 1.2, 2.2, 3.2_

- [ ] 5. Run `npm test` and confirm all tests pass
  - _Requirements: 1.1, 1.2, 2.1, 2.2, 3.1, 3.2_

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1"] },
    { "id": 1, "tasks": ["2", "3"] },
    { "id": 2, "tasks": ["4"] },
    { "id": 3, "tasks": ["5"] }
  ]
}
```

## Notes

- All code is plain JavaScript (ES modules); no new packages should be added.
- Tests use the built-in `node:test` runner via `npm test`.
- Integration tests should spawn a child process with `node:child_process` `spawnSync` and inspect stdout, stderr, and exit code.
