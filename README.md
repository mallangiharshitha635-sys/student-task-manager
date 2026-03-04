# Student Task Manager

A full-stack web application designed for students to manage their tasks efficiently. Built with React.js, Node.js, Express, and MongoDB.

## Features

- User registration and authentication (JWT)
- Create, read, update, and delete tasks
- Mark tasks as completed or pending
- Dynamic and modern glassmorphic user interface
- Separate views for pending and completed tasks

## Project Structure

- `frontend/`: React.js application powered by Vite.
- `backend/`: Node.js server with Express and MongoDB (Mongoose) models.

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB running locally or a MongoDB Atlas URI

### 1. Backend Setup

1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Create a `.env` file in the `backend` directory with the following variables:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/student_task_manager
   JWT_SECRET=your_jwt_secret_key
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup

1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Open `frontend/vite.config.js` and add a proxy if needed, or assure the API endpoints are hitting your started backend (`http://localhost:5000`). For standard CRA/Vite, the endpoints used (`/api/...`) may need proxying or full URL configurations.
   *(Note: For this template, you may need to map API calls to the server localhost url or configure Vite proxy. Example in `vite.config.js`)*
   ```javascript
    export default defineConfig({
      plugins: [react()],
      server: {
        proxy: {
          '/api': 'http://localhost:5000',
        }
      }
    })
   ```
4. Start the frontend development server:
   ```bash
   npm run dev
   ```

## Usage

- Navigate to `http://localhost:5173` (or the URL Vite provides).
- Register a new account.
- Add your tasks. As you complete them, check them off to move them to the "Completed Tasks" section.
