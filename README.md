# Angular + FastAPI Project

This project consists of an Angular frontend and a FastAPI backend. A simple integration where the frontend fetches data from the backend.

## Prerequisites

Ensure you have the following installed:

*   **Python 3.8+**
*   **Node.js 18+**
*   **Angular CLI** (`npm install -g @angular/cli`)

## Project Structure

*   `backend/`: FastAPI application
*   `frontend/`: Angular application

## Setup & Running

### 1. Backend (FastAPI)

Navigate to the `backend` directory:

```bash
cd backend
```

Install dependencies (if you haven't already):

```bash
pip install fastapi uvicorn
```

Run the server:

```bash
uvicorn main:app --reload
```

The backend API will be available at `http://localhost:8000`.
API Documentation: `http://localhost:8000/docs`

### 2. Frontend (Angular)

Open a new terminal and navigate to the `frontend` directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Usage

Once both servers are running:
1.  Open your browser to `http://localhost:4200`.
2.  The Angular app should display a message fetched from the Python backend.
