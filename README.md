# Express TypeScript Starter - CRUD API

A production-ready backend starter template built with **Express.js**, **TypeScript**, **MySQL**, and **Sequelize ORM**. This project implements a **Layered Architecture** (Controller -> Service -> Repository) and provides a solid foundation for building scalable REST APIs with proper logging, error handling, request correlation tracking, and database migrations.

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Database Setup](#database-setup)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Logging](#logging)
- [Error Handling](#error-handling)
- [Database Migrations](#database-migrations)
- [Scripts](#scripts)
- [Middleware](#middleware)
- [Contributing](#contributing)
- [License](#license)

---

## ✨ Features

✅ **TypeScript** - Full type safety and compile-time error checking  
✅ **Express.js** - Fast and minimal web framework  
✅ **MySQL Database** - Reliable relational database integration  
✅ **Sequelize ORM** - Database abstraction and model management  
✅ **Layered Architecture** - Separation of concerns (Controller, Service, Repository)  
✅ **Request Correlation ID** - Trace requests across your system  
✅ **Winston Logging** - Structured logging with daily rotating files  
✅ **Error Handling** - Custom error classes and middleware  
✅ **Input Validation** - Schema validation with Zod  
✅ **Environment Configuration** - Dotenv for environment variables  
✅ **API Versioning** - Support for multiple API versions (v1, v2)  
✅ **Development Server** - Hot reload with Nodemon  

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| **Node.js** | 20.x | JavaScript runtime |
| **Express.js** | 5.1.0 | Web framework |
| **TypeScript** | 5.8.3 | Type safety |
| **MySQL** | - | Database |
| **Sequelize** | 6.37.7 | ORM |
| **Winston** | 3.17.0 | Logging |
| **Zod** | 3.24.2 | Schema validation |
| **dotenv** | 16.4.7 | Environment variables |
| **UUID** | 11.1.0 | Unique ID generation |

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (v9 or higher) - Usually comes with Node.js
- **MySQL** (v5.7 or higher) - [Download](https://www.mysql.com/downloads/)
- **Git** - [Download](https://git-scm.com/)

### Verify Installation

```bash
node --version
npm --version
mysql --version
```

---

## 🚀 Installation

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/express-typescript-starter.git MyBackend
cd MyBackend
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages including Express, Sequelize, internal utilities, and TypeScript definitions.

---

## ⚙️ Configuration

### Step 1: Create Environment File

Create a `.env` file in the root directory with the following variables:

```env
# Server Configuration
PORT=3001
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=test_db
```

### Step 2: Update Configuration (Optional)

The configuration is managed in `src/config/index.ts`.

---

## 🗄️ Database Setup

### Step 1: Create MySQL Database

Open MySQL and create a database:

```sql
CREATE DATABASE test_db;
```

Or use the command line:

```bash
mysql -u root -p -e "CREATE DATABASE test_db;"
```

### Step 2: Run Database Migrations

```bash
npx sequelize-cli db:migrate
```

This command will:
1. Connect to your MySQL database
2. Create the `hotels` table (and others) with proper schema
3. Record migration history in `SequelizeMeta` table

---

## 🎯 Running the Application

### Development Mode (with Hot Reload)

```bash
npm run dev
```

Output:
```
Server is running on http://localhost:3001
Press Ctrl+C to stop the server.
```

### Production Mode

```bash
npm start
```

---

## 📁 Project Structure

```
crudAPI/
├── src/
│   ├── config/                  # App, DB, and Logger configurations
│   ├── controllers/             # Request handlers (Hotel, Ping)
│   ├── db/
│   │   ├── migrations/          # Database migrations
│   │   ├── models/              # Sequelize models (Hotel)
│   │   └── seeders/             # Data seeders
│   ├── dto/                     # Data Transfer Objects
│   ├── middlewares/             # Express middlewares (Error, Correlation)
│   ├── repositories/            # Data access layer
│   ├── routers/                 # API route definitions
│   │   ├── v1/
│   │   │   ├── hotel.router.ts
│   │   │   ├── ping.router.ts
│   │   │   └── index.router.ts
│   │   └── v2/
│   ├── services/                # Business logic layer
│   ├── utils/                   # Helpers and custom errors
│   ├── validators/              # Zod validation schemas
│   └── server.ts                # App entry point
│
├── logs/                        # Application logs
├── .sequelizerc                 # Sequelize config
├── .env                         # Environment variables
├── package.json
├── tsconfig.json
└── README.md
```

---

## 📡 API Documentation

### Base URL
```
http://localhost:3001/api/v1
```

### Available Endpoints

#### 1. Ping Endpoint
Verify the server status.

- **GET** `/ping`
- **GET** `/ping/health`

#### 2. Hotel Endpoints

**Create a New Hotel**

- **URL**: `/hotels`
- **Method**: `POST`
- **Body**:
  ```json
  {
      "name": "Grand Hotel",
      "address": "123 Main St, City",
      "rating": 4.5,
      "hotel_type": "Luxury"
  }
  ```
- **Response**: `201 Created`

**Get Hotel by ID**

- **URL**: `/hotels/:hotelId`
- **Method**: `GET`
- **Response**: `200 OK`
  ```json
  {
      "id": 1,
      "name": "Grand Hotel",
      "address": "123 Main St, City",
      "rating": 4.5,
      "hotel_type": "Luxury",
      "createdAt": "...",
      "updatedAt": "..."
  }
  ```

---

## 📝 Logging

The application uses **Winston Logger** (`src/config/logger.config.ts`) to generate structured logs with daily rotation. Logs are stored in the `logs/` directory.

**Log Format:**
```json
{
  "level": "info",
  "message": "Ping request received",
  "timestamp": "01-18-2026 10:30:45",
  "correlationId": "550e8400-...",
  "data": {}
}
```

---

## ❌ Error Handling

Errors are handled by `src/middlewares/error.middleware.ts` using custom error classes from `src/utils/errors/app.error.ts`.

---

## 🔄 Database Migrations

Use Sequelize CLI to manage schema changes.

- **Run Migrations**: `npm run migrate` (or `npx sequelize-cli db:migrate`)
- **Undo Migration**: `npm run rollback` (or `npx sequelize-cli db:migrate:undo`)

---

## 🔌 Middleware

- **Correlation Middleware**: Attaches a unique `x-correlation-id` to every request and log entry.
- **Validation Middleware**: Validates request bodies against Zod schemas.

---

## 🤝 Contributing

1. Fork the repo and create a feature branch.
2. Commit your changes.
3. Push to the branch and open a Pull Request.

---

## 📜 License

This project is licensed under the ISC License.
