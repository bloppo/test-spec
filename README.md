# Small Notes App

A tiny single-page notes app built with Vite, React, and TypeScript.

## Features

- Create a note with a required title and optional body
- View all saved notes in most-recently-updated order
- Edit an existing note while keeping the same note identity
- Delete a note with confirmation
- Persist notes locally in the same browser with `localStorage`
- Open the Weather header disclosure and navigate to Phoenix or Flagstaff city reports

## Storage

Saved notes are stored under the browser key:

- `notes-app:notes:v1`

## Requirements

- Node.js 20+ (validated here with Node 22)
- npm 10+

## Run locally

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in the terminal.

## Test

```bash
npm test
```

## Build

```bash
npm run build
```

## Project structure

```text
src/
├── App.tsx
├── main.tsx
├── test/
└── features/notes/
    ├── components/
    ├── model/
    ├── state/
    ├── storage/
    └── utils/

tests/
├── contract/
├── integration/
├── unit/
└── helpers/
```

## Specification artifacts

Feature planning artifacts live in:

- `specs/008-weather-city-dropdown/spec.md`
- `specs/008-weather-city-dropdown/plan.md`
- `specs/008-weather-city-dropdown/tasks.md`
- `specs/008-weather-city-dropdown/quickstart.md`

