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

### Week 4

#### Backend

- `POST /api/employees`: Added endpoint to create a new employee in SQL Server. Returns `201 Created` with `CreatedAtAction`.
- `PUT /api/employees/{id}`: Added endpoint to update existing employee fields (Name, Email, Salary, Department). Returns `204 NoContent` or `404 Not Found`.
- `GET /api/departments`: Added `DepartmentsController` endpoint to serve department dropdown data from SQL Server.
- Data Annotations Model Validation: Implemented `[Required]`, `[EmailAddress]`, and `[Range]` validation on `EmployeeDto` with `ModelState` checks.
- SQL Server Identity: Leveraged SQL Server `IDENTITY(1,1)` and EF Core `[Key]` for primary key auto-increment generation.

#### Frontend

- Angular Reactive Forms: Refactored `EmployeeFormComponent` using `ReactiveFormsModule`, `FormGroup`, `FormControl`, and `Validators`.
- Dual Add / Edit Support: Configured `EmployeeFormComponent` to handle both creating new employees (`/manage`) and editing existing records (`/manage/:id`).
- Angular Routing: Updated `app.routes.ts` with `/manage` and `/manage/:id`.
- Form Validation UI: Implemented real-time validation error indicators for Name Required, Email Required, Valid Email Format, and Salary > 0.
- EmployeeService Integration: Added `createEmployee()` (`POST`), `updateEmployee()` (`PUT`), and `getDepartments()` methods.
- Navigation & List Refresh: Automatically routes back to `/employees` upon successful save to display the updated employee table.

## How Add / Edit Works

1. **Add Employee Flow**: User clicks "+ Add Employee" button (`/manage`). The form initializes empty with Reactive Form controls. Upon submission, `EmployeeService.createEmployee()` sends an HTTP `POST` request to `/api/employees`. The backend validates `ModelState`, inserts the record into SQL Server (which generates the auto-increment `EmployeeId`), returns `201 Created`, and the frontend navigates back to `/employees` to refresh the table.
2. **Edit Employee Flow**: User clicks "Edit" next to an employee in the table (`/manage/:id`). `EmployeeFormComponent` reads the `:id` parameter from `ActivatedRoute`, calls `EmployeeService.getEmployee(id)`, and populates the form using `patchValue()`. Upon submission, `EmployeeService.updateEmployee(id, payload)` sends an HTTP `PUT` request to `/api/employees/{id}`. The backend updates the record in SQL Server, returns `204 NoContent`, and the frontend navigates back to `/employees`.

## Current Project Status

### Completed

- SQL Server database & IDENTITY auto-increment
- Entity Framework Core integration
- ASP.NET Core backend REST API (GET, POST, PUT)
- Data Annotations & ModelState validation
- Angular standalone frontend & Reactive Forms
- Client-side Form Validation
- Navigation & Dynamic Routing (`/employees`, `/manage`, `/manage/:id`)
- HttpClient integration & live backend CRUD communication

### In Progress

- Employee Delete endpoint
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

- Delete employee functionality
- Department CRUD operations
- Authentication & Authorization
- Role-Based Access Control
- Pagination & Searching
- Dashboard improvements