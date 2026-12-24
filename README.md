# Lead Management System

A responsive Lead Management System built using React.js, TypeScript, CodeIgniter 4, and MySQL. It helps manage leads, track follow-ups, and control access based on user roles.

## Project Structure

```text
Leads-Management/
│
├── backend/          # CodeIgniter 4 APIs
├── database/         # MySQL Database File
│   └── lead_management.sql
├── frontend/         # React.js + TypeScript
└── README.md
```

## Technologies Used

- React.js & TypeScript
- Bootstrap 5
- CodeIgniter 4
- PHP
- MySQL
- Axios
- JWT Authentication

## Requirements

- PHP 8.1+
- Composer
- Node.js & npm
- MySQL

## Installation & Setup

### 1. Database Setup

Create a MySQL database named `lead_management` and import the SQL file from the `database\lead_management.sql` folder using phpMyAdmin.

### 2. Backend Setup

```bash
cd backend
composer install
```

Configure your database credentials in the `.env` file.

Start the backend:

```bash
php spark serve
```

Backend URL: `http://localhost:8080`

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
``` 

Create a `.env` file and add:-
VITE_API_BASE_URL=http://localhost:8080/api 
 
Frontend URL: `http://localhost:5173` 

## Login Credentials

| Role  | Email             | Password |
|-------|-------------------|----------|
| Admin | admin@example.com | admin123 |
| User  | user@example.com  | user123  |

## Key Features

- Secure login with JWT authentication.
- Admin and User role-based access.
- Create, view, update, and delete leads.
- Search, filter, and pagination.
- Lead follow-up history.
- Dashboard with lead statistics.
- Admin-only user management.
- Admin-only CSV import and export.
- Responsive user interface.

## Role-Based Permissions

| Feature           | Admin     | User      |
|-------------------|-----------|-----------|
| View Leads        | All Leads | Own Leads |
| Add Leads         | Yes       | Yes       |
| Edit/Delete Leads | All Leads | Own Leads |
| CSV Import/Export | Yes       | No        |
| Manage Users      | Yes       | No        |
| Manage Statuses   | Yes       | No        |


## Security

- Passwords are stored in hashed format.
- JWT authentication protects APIs.
- Users can access only their own leads.
- Admin can manage all leads.
- Backend validates user roles and permissions.
- CSV import and export are restricted to Admin.

## Submission

- React.js frontend source code.
- CodeIgniter 4 backend source code.
- MySQL database file.
- README with setup instructions.
- Sample Admin and User credentials.


**Developed using React.js, TypeScript, CodeIgniter 4, PHP, and MySQL.**