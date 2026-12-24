# Campus Facility Complaint Management System

A full-stack web application that enables students to submit campus facility complaints and allows administrators/staff to view, filter, update status, and manage complaints backed by MongoDB.

## Live Deployment

- **Frontend (Render Static Site)**: https://campus-complaint-frontend-2svs.onrender.com
- **Backend API (Render Web Service)**: https://campus-complaint-backend-b2y4.onrender.com

## Features

- **Dashboard**: Displays total, pending, in-progress, and resolved complaint counts.
- **Submit Complaint**: Validated complaint submission form with client-side and server-side validation; all new complaints start with status `Pending`.
- **All Complaints**: Tabular view with live search by roll number, category filter, status filter, view details action, and delete with confirmation.
- **Complaint Details**: Displays all complaint fields (`studentName`, `rollNumber`, `email`, `category`, `location`, `description`, `status`, timestamps) and allows updating status to `In Progress` or `Resolved`.
- **Responsive UI & States**: Handles loading, empty, and error states cleanly with a persistent footer on every page.

## Tech Stack

- **Frontend**: React.js (Vite), Functional Components & Hooks, React Router (`react-router-dom`), Fetch API
- **Backend**: Node.js, Express.js, CORS, dotenv
- **Database**: MongoDB, Mongoose (`CampusComplaintDB` / `complaints` collection)

## Folder Structure

```text
fsd3-mt2-reference/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ComplaintForm.jsx
│   │   │   ├── ComplaintList.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── SubmitComplaint.jsx
│   │   │   ├── Complaints.jsx
│   │   │   └── ComplaintDetails.jsx
│   │   ├── services/
│   │   │   ├── complaint.service.js
│   │   │   └── dashboard.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Complaint.js
│   ├── controllers/
│   │   ├── complaint.controller.js
│   │   └── dashboard.controller.js
│   ├── routes/
│   │   ├── complaint.routes.js
│   │   └── dashboard.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
└── README.md
```

## API Endpoints

### Complaint APIs
| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/complaints` | Submit a new complaint (`201` on create, `400` on invalid data) |
| `GET` | `/api/complaints` | Get all complaints (optional query: `rollNumber`, `category`, `status`) |
| `GET` | `/api/complaints/:id` | Get complaint details (`200` on success, `400` invalid ID, `404` not found) |
| `PUT` | `/api/complaints/:id` | Update complaint details/status with Mongoose validators (`200`, `400`, `404`) |
| `DELETE` | `/api/complaints/:id` | Delete a complaint (`200`, `400`, `404`) |

### Dashboard API
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/dashboard` | Get `{ total, pending, inProgress, resolved }` counts |

## Environment Variables

### Backend (`backend/.env`)
- `PORT`: Port for Express server (default `5000`)
- `MONGO_URI`: MongoDB connection string (connects to database `CampusComplaintDB`)

### Frontend (`frontend/.env`)
- `VITE_API_URL`: Base URL of the backend API (e.g. `http://localhost:5000`)

## Local Installation & Running

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MONGO_URI
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
# Ensure VITE_API_URL points to your backend (http://localhost:5000)
npm run dev
```

### 3. Production Build (Frontend)
```bash
cd frontend
npm run build
```

## Deployment on Render

### 1. Deploy Backend (Web Service)
1. Push the repository to GitHub (never commit `node_modules` or `.env`).
2. In Render, click **New +** -> **Web Service** and connect your GitHub repository.
3. Configure:
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Add Environment Variables:
   - `MONGO_URI` = your MongoDB Atlas connection string
   - `PORT` = `5000` (or leave Render's default `PORT`)
5. Deploy and copy the generated backend URL (e.g. `https://your-backend.onrender.com`).

### 2. Deploy Frontend (Static Site)
1. In Render, click **New +** -> **Static Site** and connect the same GitHub repository.
2. Configure:
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
3. Add Environment Variable:
   - `VITE_API_URL` = your deployed backend URL (e.g. `https://your-backend.onrender.com`)
4. Under **Redirects/Rewrites**, add a rewrite rule so React Router client-side routes work on refresh:
   - **Source**: `/*`
   - **Destination**: `/index.html`
   - **Action**: `Rewrite`
5. Deploy the static site and verify all pages and API calls.
