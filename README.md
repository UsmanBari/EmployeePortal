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

### Week 5

#### Backend

- `DELETE /api/employees/{id}`: Added endpoint to safely delete employee records. Returns `204 NoContent` on success or `404 Not Found`.
- `DepartmentDto`: Created DTO class with `[Required]` and `[StringLength(100)]` validation rules.
- Complete Department REST API (`DepartmentsController`):
  - `GET /api/departments`: Serves department list directly from SQL Server via EF Core.
  - `GET /api/departments/{id}`: Retrieves single department details or returns `404 Not Found`.
  - `POST /api/departments`: Creates a new department in SQL Server after name trimming and case-insensitive duplicate validation (`400 BadRequest`). Returns `201 Created`.
  - `PUT /api/departments/{id}`: Updates an existing department name with duplicate checks and validation (`400 BadRequest`). Returns `204 NoContent`.
  - `DELETE /api/departments/{id}`: Safely deletes unassigned departments (`204 NoContent`).
- Foreign-Key Referential Integrity:
  - Enforces `FK_Employees_Departments` constraint (`Employees.DeptId -> Departments.Id`).
  - When attempting to delete a department with assigned employees, SQL Server blocks deletion $\rightarrow$ EF Core throws `DbUpdateException` $\rightarrow$ `DepartmentsController` catches exception and returns `409 Conflict` (`"Unable to delete this department because employees are still assigned to it."`).

#### Frontend

- Department Service (`EmployeeService`): Extended with complete Department CRUD operations (`getDepartments`, `getDepartment`, `createDepartment`, `updateDepartment`, `deleteDepartment`).
- Department Management UI (`DepartmentListComponent`):
  - Converted static placeholder table into a dynamic directory consuming live SQL Server data.
  - `+ Add Department` button and row-level `Edit` buttons opening a responsive glassmorphism modal with Reactive Form validation.
  - Row-level `Delete` buttons opening confirmation modal overlays.
  - Success alert banners (`.state-message.success`) and error alert banners (`.state-message.error`) handling HTTP `204`, `404`, and `409 Conflict` gracefully.
- Employee Service Integration:
  - Configured `EmployeeFormComponent` to load department options live from `GET /api/departments` and store `DeptId`.
  - Renaming a department automatically updates the display name for all linked employees without altering foreign key IDs.

## How Add / Edit / Delete Works

1. **Add / Edit Employee**: User manages employees via `/manage` or `/manage/:id`. Department options load dynamically from `GET /api/departments`, storing integer `DeptId`.
2. **Employee Deletion**: User clicks "Delete" next to an employee $\rightarrow$ Confirmation modal pops up $\rightarrow$ `DELETE /api/employees/{id}` returns `204 NoContent` $\rightarrow$ Employee list auto-refreshes.
3. **Department Management**: User manages departments at `/departments`. `+ Add Department` or `Edit` opens a Reactive Form modal. Submitting `POST` or `PUT` validates non-empty/duplicate names and updates SQL Server.
4. **Department Deletion & Foreign Key Protection**: User clicks "Delete" on a department $\rightarrow$ Confirmation modal appears $\rightarrow$ `DELETE /api/departments/{id}` is issued:
   - **If employees reference the department**: SQL Server enforces `FK_Employees_Departments` $\rightarrow$ API returns `409 Conflict` $\rightarrow$ Frontend displays `"Unable to delete this department because employees are still assigned to it."` without altering data.
   - **If no employees reference it**: API returns `204 NoContent` $\rightarrow$ Department is removed from UI and SQL Server.

## Current Project Status

### Completed

- SQL Server database & IDENTITY auto-increment
- Entity Framework Core integration & `FK_Employees_Departments` referential integrity
- ASP.NET Core backend REST APIs for Employees & Departments (GET, POST, PUT, DELETE)
- Data Annotations & ModelState validation
- Angular standalone frontend & Reactive Forms
- Employee Management (List, Add, Edit, Delete, Confirmation Modal)
- Department Management (Live List, Add Modal, Edit Modal, Delete Confirmation Modal)
- Foreign-Key Protection (`409 Conflict` exception handling)
- Navigation & Dynamic Routing (`/employees`, `/manage`, `/manage/:id`, `/departments`)
- HttpClient integration & live backend CRUD communication

### In Progress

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