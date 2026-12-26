# Design Document

## Overview

The Hello World CLI is a single-file Node.js program (`cli.js`) at the workspace root. It reads `process.argv`, resolves the optional `--name` argument, builds a greeting string, and writes it to `process.stdout`. No third-party packages are used; argument parsing is done with a small hand-written helper, keeping the implementation consistent with the workspace rule of plain JavaScript and no added dependencies.

## Key Decisions

| Decision | Choice | Reason |
|----------|--------|--------|
| Single file vs. modules | Single file (`cli.js`) | The feature is small enough that splitting it adds no value |
| Argument parsing | Manual `process.argv` scan | No dependencies allowed; the flag surface is minimal |
| ES module syntax | Yes (`type: "module"` already set in `package.json`) | Matches the existing project convention |
| Output stream | `console.log` for greeting, `console.error` for errors | Standard Node.js idiom; keeps stdout clean for piping |

## Architecture

```mermaid
flowchart TD
    A[node cli.js] --> B[parseName process.argv]
    B -->|name found| C{name empty?}
    B -->|flag missing| D[buildGreeting undefined]
    C -->|yes| D
    C -->|no| E[buildGreeting name]
    B -->|flag present, value missing| F[print error to stderr\nexit 1]
    D --> G[print Hello World!\nexit 0]
    E --> H[print Hello name!\nexit 0]
```

## Components and Interfaces

### `parseName(argv)`

Scans the `argv` array for the `--name` flag and returns the value that follows it.

| Return value | Meaning |
|---|---|
| `string` (non-empty) | Caller-supplied name |
| `""` (empty string) | Flag present but value is empty — fall back to default |
| `null` | Flag not present — use default greeting |
| `undefined` | Flag present but no value token follows — error condition |

```js
// Signature
function parseName(argv)  // returns string | null | undefined
```

### `buildGreeting(name)`

Constructs the greeting string.

```js
// name: string | null | undefined
// Returns: "Hello, World!" when name is falsy, "Hello, <name>!" otherwise
function buildGreeting(name)
```

### Entry point (top-level `cli.js`)

```js
const name = parseName(process.argv);
if (name === undefined) {
  console.error('Error: --name requires a value');
  process.exit(1);
}
console.log(buildGreeting(name));
```

## Data Models

No persistent state. All data is in-process:

- `argv` — `string[]` slice of `process.argv`
- `name` — `string | null | undefined` as described above
- `greeting` — `string`, the final output line

## Error Handling

| Condition | Behaviour | Requirement |
|-----------|-----------|-------------|
| `--name` flag absent | Default greeting, exit 0 | 1.1, 1.2 |
| `--name` flag with non-empty value | Personalised greeting, exit 0 | 2.1, 2.2 |
| `--name` flag with empty string value | Default greeting, exit 0 | 3.1 |
| `--name` flag present, no following token | Error to stderr, exit 1 | 3.2 |

## Testing Strategy

Unit tests use Node.js's built-in `node:test` runner (already configured in `package.json` as `npm test`). No test framework dependency is needed.

| Test | Type | Covers |
|------|------|--------|
| `parseName` returns `null` when flag absent | Unit | Req 1.1 |
| `parseName` returns the name string | Unit | Req 2.1 |
| `parseName` returns `""` for empty value | Unit | Req 3.1 |
| `parseName` returns `undefined` when no value token | Unit | Req 3.2 |
| `buildGreeting(null)` returns `"Hello, World!"` | Unit | Req 1.1 |
| `buildGreeting("Alice")` returns `"Hello, Alice!"` | Unit | Req 2.1 |
| `buildGreeting("")` returns `"Hello, World!"` | Unit | Req 3.1 |
| CLI integration: no args → stdout contains greeting | Integration | Req 1.1, 1.2 |
| CLI integration: `--name Alice` → personalised output | Integration | Req 2.1, 2.2 |
| CLI integration: `--name` with no value → exit 1 | Integration | Req 3.2 |

Property-based testing is not warranted here. The input space is small and fully enumerable, and the behaviour is better expressed as concrete examples. All meaningful edge cases (absent flag, empty string, missing value) are covered by the example tests above.

## Correctness Properties

The input space (a single optional string flag) is small and fully enumerable, so example-based tests cover all meaningful cases. The one invariant worth stating explicitly:

### Property 1: Greeting Always Contains "Hello"

For any input accepted without error, the greeting output starts with `"Hello"`. This is an example-level invariant verified by the integration tests rather than a generative property test.

**Validates: Requirements 1.1, 2.1, 3.1**
