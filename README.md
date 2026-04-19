# Stationery Stock Management Web Application

Production-ready full-stack stationery inventory dashboard built with React, Tailwind CSS, Express, and MongoDB.

## Project Structure

```text
.
|-- backend
|   |-- src
|   |   |-- config
|   |   |-- constants
|   |   |-- controllers
|   |   |-- middleware
|   |   |-- models
|   |   |-- routes
|   |   |-- services
|   |   |-- utils
|   |   `-- validators
|   |-- .env.example
|   `-- package.json
|-- frontend
|   |-- src
|   |   |-- components
|   |   |-- hooks
|   |   |-- lib
|   |   |-- styles
|   |   `-- utils
|   `-- package.json
`-- package.json
```

Additional setup and run instructions are included after the implementation files are complete.

## Highlights

- SaaS-style responsive admin dashboard with sidebar navigation
- Dashboard KPIs with bar and pie charts
- Inventory table with search, category filtering, sorting, and pagination
- Create, edit, delete, and quick restock flows
- Automatic low-stock detection and visual alert states
- Toast notifications, loading overlays, empty states, and CSV export
- Seeded starter inventory for a fast first-run experience

## Tech Stack

- Frontend: React 18, Vite, Tailwind CSS, Heroicons, Recharts
- Backend: Node.js, Express, MongoDB, Mongoose

## Setup

### 1. Install dependencies

Run these commands from the project root:

```bash
npm install
```

### 2. Configure environment variables

Backend:

```bash
cp backend/.env.example backend/.env
# PowerShell alternative:
Copy-Item backend/.env.example backend/.env
```

Frontend:

```bash
cp frontend/.env.example frontend/.env
# PowerShell alternative:
Copy-Item frontend/.env.example frontend/.env
```

Update `backend/.env` if your MongoDB instance uses a different connection string or port.

### 3. Start MongoDB

Make sure a local MongoDB server is running at the URI defined in `backend/.env`.

Default example:

```text
mongodb://127.0.0.1:27017/stationery-stock
```

### 4. Run the app

Start the backend:

```bash
npm --workspace backend run dev
```

Start the frontend in a second terminal:

```bash
npm --workspace frontend run dev
```

Frontend URL:

```text
http://localhost:5173
```

Backend URL:

```text
https://stock-management-bus9.onrender.com/
```

## API Endpoints

- `GET /api/health`
- `GET /api/inventory/meta`
- `GET /api/inventory/dashboard`
- `GET /api/inventory?page=1&limit=10&search=pen&category=Writing&sortBy=name&order=asc`
- `POST /api/inventory`
- `PUT /api/inventory/:itemId`
- `DELETE /api/inventory/:itemId`

## Important Logic Notes

- Low-stock status is derived automatically when `quantity < minimumThreshold`.
- Backend seeding runs only when the inventory collection is empty.
- Form validation runs on both the client and server for safer CRUD flows.
- Timestamps are managed by Mongoose and surfaced in the UI as recent activity.
