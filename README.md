# TaskFlow — Project Task Manager

A full-stack web application for managing project tasks, built with **React (Vite)** on the frontend and **Node.js / Express** on the backend, with **MySQL** as the database.

---

## 🚀 Features

- **View all tasks** — Dashboard with task cards showing title, description, status, and created date
- **Create a task** — Add Task form with validation (title required, description ≥ 20 characters)
- **Mark as Completed** — One-click task completion
- **Delete a task** — Remove tasks instantly
- **Filter by status** — All / Pending / In Progress / Completed
- **Dark / Light mode toggle** — Persisted to localStorage
- **Responsive design** — Mobile-friendly layout
- **Loading indicator** — Spinner while fetching data
- **Empty state** — Helpful UI when no tasks exist
- **Toast notifications** — Success / error feedback

---

## 🛠️ Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 19, Vite, React Router DOM    |
| Styling    | Vanilla CSS (custom design system)  |
| HTTP Client| Axios                               |
| Backend    | Node.js, Express.js                 |
| Database   | MySQL                               |
| ORM/Driver | mysql2                              |

---

## 📁 Project Structure

```
O2H/
├── backend/
│   ├── config/
│   │   └── db.js            # MySQL connection pool
│   ├── controllers/
│   │   └── taskController.js
│   ├── models/
│   │   └── taskModel.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── .env                 # (not committed) DB credentials
│   └── server.js
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   └── TaskCard.jsx
    │   ├── context/
    │   │   └── ThemeContext.jsx
    │   ├── pages/
    │   │   ├── Dashboard.jsx
    │   │   └── AddTask.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    └── package.json
```

---

## ⚙️ Setup & Run

### Prerequisites
- Node.js ≥ 18
- MySQL server running

### 1. Clone the repository
```bash
git clone https://github.com/vtu25572-droid/VTU25572-O2H.git
cd VTU25572-O2H
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=taskflow_db
PORT=5000
```

Create the MySQL database and table:
```sql
CREATE DATABASE taskflow_db;
USE taskflow_db;
CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  description TEXT NOT NULL,
  status ENUM('Pending', 'In Progress', 'Completed') DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Start the backend:
```bash
node server.js
# → Server running on http://localhost:5000
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
# → App running on http://localhost:5173
```

---

## 📡 REST API Endpoints

| Method | Endpoint        | Description           |
|--------|-----------------|-----------------------|
| GET    | `/tasks`        | Get all tasks         |
| POST   | `/tasks`        | Create a new task     |
| PUT    | `/tasks/:id`    | Update task status    |
| DELETE | `/tasks/:id`    | Delete a task         |

### POST `/tasks` — Request Body
```json
{
  "title": "Build Login Page",
  "description": "Create a responsive login page with validation",
  "status": "Pending"
}
```

---

## 🎨 Design

- Premium dark mode with purple/blue gradient accent
- Glassmorphism navbar with backdrop blur
- Animated task cards with hover effects
- Status badges (Pending / In Progress / Completed)
- Toast notifications for user feedback
- Fully responsive (mobile → desktop)

---

## 📝 Assumptions

1. MySQL is running locally on port 3306.
2. Only `Pending` and `In Progress` can be set when creating a task; `Completed` is set via the dashboard action.
3. Soft-deletes are not implemented — deletion is permanent.
4. Authentication is out of scope for this version.

---

*Built for the O2H Full-Stack Assessment.*
