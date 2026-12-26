# Requirements Document

## Introduction

A lightweight Node.js command-line interface (CLI) that greets the user. When run with no arguments it prints "Hello, World!". When run with a `--name` flag it prints a personalised greeting. The project uses plain JavaScript with no added dependencies, consistent with the existing workspace conventions.

## Glossary

| Term | Definition |
|------|------------|
| CLI | Command-line interface; a program invoked from a terminal |
| Entry point | The file executed directly by Node.js (`cli.js`) |
| `--name` flag | An optional command-line argument that accepts a string value |
| Greeting | The text printed to standard output by the CLI |

## Requirements

### Requirement 1: Default Greeting

**User Story:** As a developer, I want to run the CLI and see a greeting printed to the terminal, so that I can verify the program works.

#### Acceptance Criteria

1. THE CLI SHALL print `Hello, World!` to standard output when invoked with no arguments.
2. THE CLI SHALL exit with code `0` after printing the greeting.

---

### Requirement 2: Personalised Greeting

**User Story:** As a developer, I want to pass a name to the CLI and receive a personalised greeting, so that the tool can address specific users.

#### Acceptance Criteria

1. WHEN the `--name` flag is provided with a non-empty string value, THE CLI SHALL print `Hello, <name>!` to standard output, where `<name>` is the supplied value.
2. WHEN the `--name` flag is provided, THE CLI SHALL exit with code `0` after printing the personalised greeting.

---

### Requirement 3: Error Handling

**User Story:** As a developer, I want the CLI to handle missing or empty name values gracefully, so that it never crashes on bad input.

#### Acceptance Criteria

1. IF the `--name` flag is supplied with an empty string, THEN THE CLI SHALL fall back to the default greeting `Hello, World!`.
2. IF the `--name` flag is supplied without a value, THEN THE CLI SHALL print an error message to standard error and exit with code `1`.
