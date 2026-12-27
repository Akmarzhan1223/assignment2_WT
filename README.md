# Assignment 2 — Events API with Express (Variant 5)

## Student information

- **Full name:** Akmarzhan Nurtas
- **Group:** SE-2538
- **Last digit of student ID:** 5
- **Variant:** Events (`/api/events`)

## Install and run

```bash
npm install
npm start
# or
npm run dev
Server runs on http://localhost:3000 (or process.env.PORT).
```

## Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/` | API info |
| GET | `/api/events` | List all events; optional `?city=<value>` filter |
| GET | `/api/events/:id` | Get one event |
| POST | `/api/events` | Create an event (201 + `Location`) |
| PUT | `/api/events/:id` | Replace an event |
| PATCH | `/api/events/:id` | Partial update |
| DELETE | `/api/events/:id` | Delete an event (204) |
## Architecture
A request enters app.js, where middleware runs in order: requestId sets req.id and the X-Request-Id header; logger records method, path, status, and duration via res.on('finish'); express.json() parses the body. Then the router in src/routes/events.routes.js matches the method and path, runs the validate middleware for POST/PUT/PATCH, and calls the controller in src/controllers/events.controller.js. The controller calls the model in src/models/events.model.js, which reads and writes data/events.json with fs/promises. The controller sends the JSON response. Unknown paths go to notFound, and any error goes to errorHandler, which is registered last.

## What Express replaced from Assignment 1

1. Manual routing with `matchRoute` → `express.Router()` and `router.route()`.
2. Manual URL parsing with `new URL` → `req.params` and `req.query`.
3. Manual body reading via `req.on('data')` → `express.json()`.
4. Manual JSON response with `res.writeHead` + `res.end` → `res.status().json()`.
5. Manual 404/405 handling in `server.js` → `notFound` middleware and `router.route().all()`.
6. Manual `try/catch` in `server.js` → centralized `errorHandler` middleware.
7. Manual logger with `res.on('finish')` → still custom, but registered as middleware.

## AI usage statement
AI tools (DeepSeek) were used for code review and debugging assistance.

