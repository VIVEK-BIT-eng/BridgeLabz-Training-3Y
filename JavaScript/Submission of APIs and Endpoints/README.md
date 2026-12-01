# Assignment 10 — Complete Solutions

This ZIP contains five independent solutions. Each question has its own `db.json` and runs on a different JSON Server port.

## Requirements
- Node.js and npm
- JSON Server
- A browser
- Internet access for the jQuery CDN used in Q1 and Q3

Install JSON Server once:
```bash
npm install -g json-server
```

## Run each question

Open a terminal in the relevant question folder and run the matching command:

| Question | Folder | Command | URL |
|---|---|---|---|
| Q1 Live Search | `Q1-live-search` | `json-server --watch db.json --port 3001` | http://localhost:3001 |
| Q2 Employee Dashboard | `Q2-employee-status` | `json-server --watch db.json --port 3002` | http://localhost:3002 |
| Q3 Task Manager | `Q3-task-manager` | `json-server --watch db.json --port 3003` | http://localhost:3003 |
| Q4 Multi-API Dashboard | `Q4-multi-api-dashboard` | `json-server --watch db.json --port 3004` | http://localhost:3004 |
| Q5 Timetable Viewer | `Q5-timetable-viewer` | `json-server --watch db.json --port 3005` | http://localhost:3005 |

In a second terminal, open that question's `index.html` in your browser. If your browser blocks local-file requests, use a simple static server from that question folder:
```bash
npx http-server -p 5501
```
Then open the URL printed by the command.

**Important:** Run only the `db.json` belonging to that question. Each question's JavaScript already uses its assigned port.

## Notes
- Q1 uses JSON Server's `q` full-text search parameter.
- Q2 and Q3 use PATCH to update only the changed field.
- Q3 sends query parameters for the selected filter.
- Q4 uses `fetch()` and `Promise.all()` to request three resources concurrently.
- Q5 requests `/timetable?day=Monday` (or the selected weekday).
- Sample records are included in every database. Changes made through PATCH are saved in that question's JSON Server data.
