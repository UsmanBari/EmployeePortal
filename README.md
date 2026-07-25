# Employee Portal

A full-stack Employee Management System developed during my Full Stack Internship.

## Project Description

Employee Portal combines an ASP.NET Core Web API, an Angular standalone frontend, and a SQL Server database. The current version reflects the first three weeks of the internship project: database setup, backend connectivity with Entity Framework Core, and a responsive Angular dashboard that now consumes live employee data from the API.

The Angular frontend is fully connected to the ASP.NET Core backend using HttpClient and now displays live data from SQL Server instead of mock data.

## Tech Stack

### Frontend

- Angular (Standalone Components)
- TypeScript
- Angular Router

### Backend

- ASP.NET Core Web API
- Entity Framework Core

### Database

- Microsoft SQL Server

## Folder Structure

```text
EmployeePortal/
│
├── backend/
│   └── EmployeePortal.Api/
├── frontend/
│   └── employee-portal/
├── database/
│   └── EmployeePortal.sql
└── README.md
```

## Features Completed

### Week 1

- Initial project setup
- SQL Server database creation
- Departments table
- Employees table
- ASP.NET Core Web API setup
- Angular project setup
- SQL Server Management Studio configuration
- Swagger integration
- Database connectivity

### Week 2

#### Database

- Inserted sample departments
- Inserted sample employees
- Practiced SQL INNER JOIN queries

#### Backend

- Installed Entity Framework Core
- Configured SQL Server connection
- Created `EmployeeDbContext`
- Created `Employee` model
- Created `Department` model
- Registered `DbContext` using dependency injection
- Successfully connected ASP.NET Core with SQL Server

#### Frontend

- Configured Angular routing
- Employee List page
- Employee Form page
- Department List page
- Navigation menu
- Router outlet configuration
- Default routing
- Responsive dashboard layout

### Week 3

#### Database

- Optimized database usage without schema changes

#### Backend

- EmployeeController
- GET /api/employees
- GET /api/employees/{id}
- DTO implementation
- Async API methods
- Department data included in responses
- CORS configuration
- Live REST API endpoints

#### Frontend

- Angular HttpClient integration
- Employee interface
- EmployeeService
- Live API communication
- Employee table using *ngFor
- Loading state
- Error handling
- Empty state
- Connected frontend to backend

## Current Project Status

### Completed

- SQL Server database
- Entity Framework Core integration
- ASP.NET Core backend
- Angular frontend
- Navigation
- Routing
- Dashboard layout
- REST API GET endpoints
- Angular HttpClient integration
- Frontend and backend communication

### In Progress

- REST API CRUD endpoints
- Employee and department forms
- Validation
- Authentication and authorization

## Architecture

```text
Angular Frontend
        │
        │ HTTP Requests
        ▼
ASP.NET Core Web API
        │
        │ Entity Framework Core
        ▼
SQL Server
```

## Installation

### Prerequisites

- .NET 10 SDK
- Node.js 20+ and npm
- SQL Server or SQL Server Express

### Clone the Repository

```bash
git clone https://github.com/UsmanBari/EmployeePortal.git
cd EmployeePortal
```

### Restore the Database

Run `database/EmployeePortal.sql` in SQL Server Management Studio or your preferred SQL client to create the database and seed the initial data.

## How to Run the Backend

The backend connection string is defined in `backend/EmployeePortal.Api/appsettings.json`.

```bash
cd backend/EmployeePortal.Api
dotnet restore
dotnet run
```

The API starts with Swagger enabled in development.

## How to Run the Frontend

```bash
cd frontend/employee-portal
npm install
npm start
```

Open `http://localhost:4200/` in your browser.

## Technologies Used

- Angular (Standalone)
- TypeScript
- ASP.NET Core Web API
- Entity Framework Core
- SQL Server
- Swagger/OpenAPI
- C#

## Screenshots

Add screenshots here as the UI evolves.

- Dashboard screenshot placeholder
- Employee list screenshot placeholder
- Employee form screenshot placeholder
- Department list screenshot placeholder

## Future Improvements

- Employee CRUD operations
- Department CRUD operations
- Forms for Add/Edit Employee
- Delete functionality
- Validation
- Authentication & Authorization
- Role-Based Access Control
- Pagination & Searching
- Dashboard improvements