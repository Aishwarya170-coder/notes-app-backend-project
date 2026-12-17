# Notes App Backend

A beginner-friendly Node.js + Express REST API for creating, viewing, editing and deleting notes.

## Requirements
- Node.js (LTS version)
- VS Code (recommended)

## Setup
1. Extract the ZIP file.
2. Open this folder in VS Code.
3. Open Terminal > New Terminal.
4. Run: `npm install`
5. Run: `npm start`
6. Open `http://localhost:3000` in your browser. You should see a success message.

## API endpoints
| Method | URL | Purpose |
|---|---|---|
| GET | `/api/notes` | View all notes |
| GET | `/api/notes/1` | View one note (replace 1 with an ID) |
| POST | `/api/notes` | Create a note |
| PUT | `/api/notes/1` | Edit a note |
| DELETE | `/api/notes/1` | Delete a note |

## Example: create a note
Use Postman, select POST, enter `http://localhost:3000/api/notes`, choose Body > raw > JSON, and send:

```json
{
  "title": "My first note",
  "content": "Learning backend development"
}
```

## Important
This starter project stores notes in memory. Notes will reset when the server restarts. A database such as MongoDB can be added in a later lesson.
