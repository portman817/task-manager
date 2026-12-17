# Task Manager

A full-stack task management application with a Spring Boot REST API, React frontend, JWT authentication, and role-based access control.

The application allows users to manage their personal tasks and administrators to manage users, tasks, and task assignments.

## Tech Stack

### Backend

- Java 17
- Spring Boot
- Spring Security
- JWT
- PostgreSQL
- Spring Data JPA
- Swagger / OpenAPI
- Maven
- Docker
- Docker Compose

### Frontend

- JavaScript
- React
- React Router
- Vite
- CSS
- Fetch API

## Features

### Backend

- User registration and login
- JWT-based authentication
- Role-based access control (USER and ADMIN)
- Current user management
- Administrative user management
- Task CRUD operations
- Task ownership management
- Task reassignment between users
- Partial task updates (PATCH)
- Request validation
- Swagger / OpenAPI documentation

### Frontend

#### Authentication

- User registration
- User login
- JWT token management
- Session restoration
- Logout
- Role-based navigation
- Protected admin route

#### User Panel

- View personal tasks
- Create tasks
- Edit tasks
- Delete tasks
- Update task status
- Update username
- Change password
- Automatic task list refresh when returning to the user panel

#### Admin Panel

- View all registered users
- Create users
- Edit user information
- Change user passwords
- Delete users
- View tasks assigned to individual users
- Create tasks for users
- Edit user tasks
- Delete user tasks
- Reassign tasks to other users

## Project Structure

    Task-Manager/
    ├── src/                         # Spring Boot backend
    ├── frontend/                    # React frontend
    │   ├── src/
    │   │   ├── api/                 # API request functions
    │   │   ├── components/
    │   │   │   ├── admin/           # Administrative components
    │   │   │   │   ├── CreateUserForm.jsx
    │   │   │   │   ├── ChangeUserPasswordForm.jsx
    │   │   │   │   ├── EditUserForm.jsx
    │   │   │   │   └── UsersList.jsx
    │   │   │   ├── auth/            # Authentication components
    │   │   │   │   ├── LoginForm.jsx
    │   │   │   │   └── RegisterForm.jsx
    │   │   │   ├── task/            # Shared task components
    │   │   │   │   ├── CreateTaskForm.jsx
    │   │   │   │   ├── EditTaskForm.jsx
    │   │   │   │   └── TaskItem.jsx
    │   │   │   └── user/            # Current user components
    │   │   │       ├── ChangePasswordForm.jsx
    │   │   │       ├── UpdateUsernameForm.jsx
    │   │   │       └── Welcome.jsx
    │   │   ├── constants/           # Application constants
    │   │   ├── pages/               # Application pages
    │   │   └── App.jsx              # Main application component
    │   └── package.json
    ├── pom.xml
    ├── Dockerfile
    ├── docker-compose.yml
    └── README.md

Frontend components are organized by feature and responsibility. Task components are shared between the user and admin panels to avoid code duplication.

## Getting Started

### Prerequisites

- Docker
- Docker Compose
- Node.js
- npm
- Java 17 and Maven (for local backend development)

### Running the Backend

From the project root, build and start the Docker containers:

    docker compose up -d --build

Check the container status:

    docker compose ps

The backend is available at:

    http://localhost:8080

### Running the Frontend

Go to the frontend directory:

    cd frontend

Install dependencies:

    npm install

Start the development server:

    npm run dev

The frontend is available at:

    http://localhost:5173

## API Documentation

The REST API is documented using Swagger / OpenAPI.

Swagger UI is available at:

    http://localhost:8080/swagger-ui/index.html

Protected endpoints require a valid JWT token.

## User Roles

| Feature | USER | ADMIN |
|---|---|---|
| Manage personal tasks | Yes | Yes |
| Update personal profile | Yes | Yes |
| Access admin panel | No | Yes |
| Manage users | No | Yes |
| Manage other users' tasks | No | Yes |
| Reassign tasks | No | Yes |

## Development Status

The core backend and frontend functionality has been implemented.

The project is currently undergoing refactoring focused on code quality, consistent naming conventions, separation of responsibilities, and API request standardization.

Frontend components are organized into feature-based directories.

All form components disable submit buttons while asynchronous requests are in progress to prevent duplicate submissions.

The next development steps include completing the API layer refactoring, improving error handling, enhancing the user interface, and reviewing backend dependencies for security vulnerabilities.

## Roadmap

### Backend

- [x] Spring Boot project setup with Maven
- [x] PostgreSQL integration
- [x] Entity and domain model implementation
- [x] Repository layer with Spring Data JPA
- [x] Service layer and business logic
- [x] REST API controller implementation
- [x] Request and response DTO implementation
- [x] Entity-to-DTO mapping
- [x] Request validation
- [x] Global exception handling
- [x] Spring Security configuration
- [x] JWT authentication and authorization
- [x] Role-based access control
- [x] User registration and login
- [x] User task management
- [x] Current user profile management
- [x] Administrative user management
- [x] Administrative task management
- [x] Task reassignment
- [x] OpenAPI and Swagger documentation
- [x] Service layer testing
- [ ] Backend dependency and security review

### Frontend

- [x] React application setup
- [x] User registration and login forms
- [x] Authentication and session management
- [x] User task management interface
- [x] Current user profile management interface
- [x] Admin panel
- [x] Administrative user management interface
- [x] Administrative task management interface
- [x] Task reassignment interface
- [x] Client-side routing
- [x] Role-based route protection
- [x] Feature-based component organization
- [x] Prevention of duplicate form submissions
- [x] Component naming standardization
- [x] API layer refactoring and standardization
- [x] Separation of API calls from form components
- [x] JSDoc documentation and type annotations
- [x] App component refactoring
- [x] Asynchronous effect cleanup
- [x] React component refactoring
- [ ] Improved error handling
- [ ] Loading states and user feedback
- [ ] UI/UX improvements

### Infrastructure & Containerization

- [x] Backend containerization with Docker
- [x] PostgreSQL container setup
- [x] Multi-container orchestration with Docker Compose
- [x] Persistent database storage with Docker Volumes
- [x] Environment-based configuration
- [x] Database health checks
- [x] Container startup dependency management

### Integration & Finalization

- [x] Frontend and backend integration
- [ ] Dependency updates
- [ ] Final integration testing

## Project Purpose

This project was created as a full-stack learning project focused on practical experience with REST API development, authentication, authorization, database integration, React, and frontend-backend communication.