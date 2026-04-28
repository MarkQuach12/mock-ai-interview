# Issue Tracker

A small full-stack issue tracker built with Express + SQLite on the backend and React (Vite) on the frontend. Issues have a title, description, status, and priority, and can be created, listed, viewed, and updated through a simple REST API.

## Backend

```bash
cd backend
npm install
npm start
```

The server runs on `http://localhost:3001`. A SQLite database file (`database.db`) is created automatically in the `backend/` directory on first run.

For development with auto-reload on file changes:

```bash
npm run dev
```

## Frontend

```bash
cd frontend
npm install
npm run dev
```

Vite will print a local URL (typically `http://localhost:5173`). The frontend expects the backend to be running on port 3001.

## Tests

```bash
cd backend
npm test
```

## API

| Method | Path           | Description                        |
| ------ | -------------- | ---------------------------------- |
| GET    | `/issues`      | List all issues                    |
| GET    | `/issues/:id`  | Get one issue by id                |
| POST   | `/issues`      | Create a new issue (title required)|
| PUT    | `/issues/:id`  | Update fields on an existing issue |
