# MERN Mongoose CRUD

This project demonstrates how to insert, update, delete, and fetch MongoDB documents using Mongoose, Express, and a React JS frontend.

## Features

- Create a student record
- Fetch all student records
- Update an existing student record
- Delete a student record
- React UI connected to Express API
- Mongoose model, controller, and route structure

## Tech Stack

- MongoDB
- Express.js
- React JS
- Node.js
- Mongoose

## Project Structure

```text
mern-mongoose-crud/
  client/   React frontend
  server/   Express + Mongoose backend
```

## Setup

1. Install dependencies:

```bash
npm run install-all
```

2. Create `server/.env` from `server/.env.example`:

```bash
MONGO_URI=mongodb://127.0.0.1:27017/mern_mongoose_crud
PORT=5000
```

3. Start MongoDB locally, or replace `MONGO_URI` with your MongoDB Atlas connection string.

4. Run the project:

```bash
npm run dev
```

The backend runs on `http://localhost:5000`.
The frontend runs on `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/students` | Fetch all documents |
| GET | `/api/students/:id` | Fetch one document |
| POST | `/api/students` | Insert a document |
| PUT | `/api/students/:id` | Update a document |
| DELETE | `/api/students/:id` | Delete a document |

## Example Student Document

```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "course": "MERN Stack",
  "age": 21
}
```
