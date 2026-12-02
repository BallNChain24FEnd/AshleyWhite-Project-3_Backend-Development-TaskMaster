# TaskMaster API

## Project Overview

TaskMaster is a secure RESTful backend API developed for Productivity Inc. The application allows authenticated users to create and manage personal projects and their associated tasks. This capstone project applies concepts from Modules 12, 13, and 14, including Express routing, Mongoose data modeling, CRUD operations, password hashing, JWT authentication, and ownership-based authorization.

## Data Models

| Model | Fields |
|---|---|
| User | username, email, password |
| Project | name, description, user |
| Task | title, description, status, project |

## Model Relationships

- A user can own multiple projects.
- A project belongs to one user.
- A project can contain multiple tasks.
- A task belongs to one project.

## Planned API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/users/register | Register a new user |
| POST | /api/users/login | Authenticate a user and return a JWT |

### Projects

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/projects | Create a project |
| GET | /api/projects | Retrieve the authenticated user's projects |
| GET | /api/projects/:id | Retrieve a specific project |
| PUT | /api/projects/:id | Update a project |
| DELETE | /api/projects/:id | Delete a project |

### Tasks

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/projects/:projectId/tasks | Create a task within a project |
| GET | /api/projects/:projectId/tasks | Retrieve tasks within a project |
| PUT | /api/tasks/:taskId | Update a task |
| DELETE | /api/tasks/:taskId | Delete a task |

## Security Plan

Passwords will be hashed using bcrypt before being stored in MongoDB. JWT authentication middleware will protect all project and task endpoints.

Project ownership will be verified using the authenticated user's ID. Task authorization will be determined by verifying ownership of the task's parent project.

Environment variables will protect database credentials and JWT secrets.

## Development Approach

This project follows the DRY (Don't Repeat Yourself) principle by adapting reusable code and patterns from previous course labs, skills-based assessments, and instructor demonstrations.