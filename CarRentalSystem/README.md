# Car Rental Management System

A simple, college-level full-stack web application built with .NET 8 Web API and Angular 17.

## Tech Stack
- **Backend:** ASP.NET Core 8 Web API, Entity Framework Core, SQLite.
- **Frontend:** Angular 17, Bootstrap 5.

## Prerequisites
- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [Node.js](https://nodejs.org/) (v18 or later)
- [Angular CLI](https://angular.io/cli) (`npm install -g @angular/cli`)

## Setup Instructions

### 1. Backend Setup
1. Open a terminal in the `CarRental.API` folder:
   ```bash
   cd CarRental.API
   ```
2. Restore dependencies:
   ```bash
   dotnet restore
   ```
3. Update the database (SQLite):
   ```bash
   dotnet ef database update
   ```
4. Run the API:
   ```bash
   dotnet run
   ```
   The API will be available at `http://localhost:5000` (or check the terminal output for the specific port). Swagger documentation can be found at `http://localhost:5000/swagger`.

### 2. Frontend Setup
1. Open a new terminal in the `car-rental-ui` folder:
   ```bash
   cd car-rental-ui
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   ng serve
   ```
4. Open your browser and navigate to `http://localhost:4200`.

## Default Admin Credentials
- **Email:** `admin@admin.com`
- **Password:** `admin123`

## Features
- **User Authentication:** Register and Login (JWT-based).
- **Dashboard:** Overview of system stats.
- **Car Management:** View, Add, Edit, and Delete cars (Add/Edit/Delete restricted to Admin).
- **Booking:** Customers can book available cars.
- **My Bookings:** View and cancel your bookings.
