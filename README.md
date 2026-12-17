# Student Management System

A full-stack web application to manage student records, built with Spring Boot and React.js.

## Features
- Create, Read, Update, and Delete student records
- Search students by name
- Filter students by course
- View toppers list
- Dashboard with stats cards, live search, and course filter
- Global exception handling with standard ApiResponse structure
- Proper HTTP status codes (200, 201, 400, 404, 409)
- Validation using @Valid and @Email

## Tech Stack
- **Backend:** Java, Spring Boot, Spring Data JPA, Hibernate, PostgreSQL, REST APIs
- **Frontend:** React.js, JavaScript, HTML5, CSS3, Axios
- **Tools:** Git, GitHub, Postman, Eclipse IDE, VS Code

## Project Structure
- `student-backend/` - Spring Boot REST API
- `student-frontend/` - React dashboard

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/students | Create student |
| GET | /api/students | Get all students |
| GET | /api/students/{id} | Get student by ID |
| PUT | /api/students/{id} | Update student |
| DELETE | /api/students/{id} | Delete student |
| GET | /api/students/search | Search by name |
| GET | /api/students/course/{course} | Filter by course |
| GET | /api/students/toppers | Get toppers list |

## How to Run

### Backend
1. Create a PostgreSQL database
2. Update database username and password in application.properties
3. Run the main Spring Boot application class
4. Backend runs on http://localhost:8080

### Frontend
- cd student-frontend
- npm install
- npm start
- Frontend runs on http://localhost:3000

## Author
- **Ankit Kashyap**
- LinkedIn: https://www.linkedin.com/in/ankitjkashyap
- GitHub: https://github.com/AnkitJKashyap
