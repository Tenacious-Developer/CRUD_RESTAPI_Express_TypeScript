# Express TypeScript Starter - CRUD API

A production-ready backend starter template built with **Express.js**, **TypeScript**, **MySQL**, and **Sequelize ORM**. This template provides a solid foundation for building scalable REST APIs with proper logging, error handling, request correlation tracking, and database migrations.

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

This will install all required packages:
- Express and its types
- TypeScript and type definitions
- Sequelize CLI and MySQL driver
- Winston for logging
- Other utilities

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

The configuration is managed in `src/config/index.ts`:

```typescript
export const serverConfig: ServerConfig = {
    PORT: Number(process.env.PORT) || 3001
};

export const dbConfig: DBConfig = {
    DB_HOST: process.env.DB_HOST || 'localhost',
    DB_USER: process.env.DB_USER || 'root',
    DB_PASSWORD: process.env.DB_PASSWORD || '',
    DB_NAME: process.env.DB_NAME || 'test_db',
};
```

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
2. Create the `hotels` table with proper schema
3. Record migration history in `SequelizeMeta` table

**Migration File Created:** `src/db/migrations/20260118170119-hotel-table.ts`

**Tables Created:**
- `hotels` - Stores hotel information
  - `id` (INT, PRIMARY KEY, AUTO_INCREMENT)
  - `name` (VARCHAR(100), NOT NULL)
  - `address` (VARCHAR(255), NOT NULL)
  - `rating` (INT, NOT NULL)
  - `created_at` (TIMESTAMP)
  - `updated_at` (TIMESTAMP)

### Step 3: Verify Migration (Optional)

```bash
mysql -u root -p test_db -e "SHOW TABLES;"
```

You should see:
```
+-------------------+
| Tables_in_test_db |
+-------------------+
| SequelizeMeta     |
| hotels            |
+-------------------+
```

---

## 🎯 Running the Application

### Development Mode (with Hot Reload)

```bash
npm run dev
```

This uses **Nodemon** to automatically restart the server when files change.

Output:
```
Server is running on http://localhost:3001
Press Ctrl+C to stop the server.
```

### Production Mode

```bash
npm start
```

This runs the application without file watching (best for production).

---

## 📁 Project Structure

```
crudAPI/
├── src/
│   ├── config/
│   │   ├── config.js                    # Sequelize config wrapper
│   │   ├── config.ts                    # Database configuration
│   │   ├── index.ts                     # Server and DB config export
│   │   └── logger.config.ts             # Winston logger setup
│   │
│   ├── controllers/
│   │   └── ping.controller.ts           # Request handlers
│   │
│   ├── routers/
│   │   ├── v1/
│   │   │   ├── index.router.ts          # V1 API root router
│   │   │   └── ping.router.ts           # Ping routes
│   │   └── v2/
│   │       └── index.router.ts          # V2 API root router
│   │
│   ├── middlewares/
│   │   ├── error.middleware.ts          # Error handling
│   │   └── correlation.middleware.ts    # Request correlation tracking
│   │
│   ├── db/
│   │   ├── migrations/
│   │   │   └── 20260118170119-hotel-table.ts    # Hotel table migration
│   │   ├── models/
│   │   │   └── index.js                 # Database model initialization
│   │   └── seeders/                     # Test data seeders
│   │
│   ├── validators/
│   │   ├── index.ts                     # Validation middleware
│   │   └── ping.validator.ts            # Ping endpoint schema
│   │
│   ├── utils/
│   │   ├── errors/
│   │   │   └── app.error.ts             # Custom error classes
│   │   └── helpers/
│   │       └── request.helpers.ts       # Request utilities
│   │
│   └── server.ts                        # Express server entry point
│
├── logs/
│   └── [Date]-app.log                   # Daily rotating log files
│
├── .sequelizerc                         # Sequelize CLI configuration
├── .env                                 # Environment variables (create this)
├── package.json                         # Project metadata and scripts
├── tsconfig.json                        # TypeScript configuration
└── README.md                            # This file
```

---

## 📡 API Documentation

### Base URL
```
http://localhost:3001/api/v1
```

### Available Endpoints

#### 1. Ping Endpoint
Get a simple pong response to verify the server is running.

**Request:**
```
GET /api/v1/ping
```

**Response (200 OK):**
```json
{
  "message": "Pong!"
}
```

**Example with cURL:**
```bash
curl http://localhost:3001/api/v1/ping
```

#### 2. Health Check
Get the health status of the server.

**Request:**
```
GET /api/v1/ping/health
```

**Response (200 OK):**
```
OK
```

**Example with cURL:**
```bash
curl http://localhost:3001/api/v1/ping/health
```

---

## 📝 Logging

The application uses **Winston Logger** for comprehensive logging.

### Log Configuration

**Location:** `src/config/logger.config.ts`

Features:
- ✅ Console output for real-time monitoring
- ✅ Daily rotating log files (automatically rotates every 24 hours)
- ✅ JSON formatted logs for easy parsing
- ✅ Correlation ID tracking for request tracing
- ✅ Timestamps in MM-DD-YYYY HH:mm:ss format

### Log File Location

```
logs/2026-01-18-app.log
logs/2026-01-17-app.log
...
```

**Log Format:**
```json
{
  "level": "info",
  "message": "Ping request received",
  "timestamp": "01-18-2026 10:30:45",
  "correlationId": "550e8400-e29b-41d4-a716-446655440000",
  "data": {}
}
```

### Logging Examples

```typescript
import logger from './config/logger.config';

// Info log
logger.info("Ping request received");

// Error log
logger.error("Database connection failed", { error: err.message });

// Warning log
logger.warn("Deprecated API endpoint used");
```

---

## ❌ Error Handling

The application has a comprehensive error handling system.

### Error Middleware

Two error handlers are implemented:

1. **AppErrorHandler** - Handles custom application errors
2. **GenericErrorHandler** - Catches all unhandled errors

**Location:** `src/middlewares/error.middleware.ts`

### Custom Error Classes

**Location:** `src/utils/errors/app.error.ts`

Available error types:
- `InternalServerError` (500)
- `BadRequestError` (400)
- `NotFoundError` (404)
- `UnauthorizedError` (401)

### Error Response Format

```json
{
  "success": false,
  "message": "Error description"
}
```

### Using Error Classes

```typescript
import { InternalServerError } from '../utils/errors/app.error';

throw new InternalServerError("Database query failed");
```

---

## 🔄 Database Migrations

Sequelize migrations manage database schema changes in version control.

### Creating a New Migration

```bash
npx sequelize-cli migration:generate --name create-users-table
```

This creates a new file in `src/db/migrations/`.

### Running Migrations

```bash
# Run pending migrations
npx sequelize-cli db:migrate

# Undo last migration
npx sequelize-cli db:migrate:undo

# Undo all migrations
npx sequelize-cli db:migrate:undo:all
```

### Migration File Structure

```typescript
import { QueryInterface } from "sequelize";

module.exports = {
  async up(queryInterface: QueryInterface) {
    // Create table or add columns
    await queryInterface.sequelize.query(`
      CREATE TABLE users (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(100) NOT NULL
      );
    `);
  },

  async down(queryInterface: QueryInterface) {
    // Rollback changes
    await queryInterface.sequelize.query(`
      DROP TABLE IF EXISTS users;
    `);
  }
};
```

---

## 📋 Scripts

Available npm scripts:

```bash
# Start development server with hot reload
npm run dev

# Start production server
npm start

# Run database migrations
npx sequelize-cli db:migrate

# Generate new migration
npx sequelize-cli migration:generate --name migration-name

# Undo last migration
npx sequelize-cli db:migrate:undo

# List migrations
npx sequelize-cli db:migrate:status
```

---

## 🔌 Middleware

### Correlation Middleware

Automatically attaches a unique UUID to every request for end-to-end tracing.

**Location:** `src/middlewares/correlation.middleware.ts`

**Features:**
- Generates unique correlation ID for each request
- Stores in request headers as `x-correlation-id`
- Available in logs for debugging
- Uses `AsyncLocalStorage` for context management

**Access Correlation ID:**
```typescript
import { getCorrelationId } from '../utils/helpers/request.helpers';

const correlationId = getCorrelationId();
console.log(correlationId); // "550e8400-e29b-41d4-a716-446655440000"
```

### Input Validation Middleware

Validates request body/query parameters using Zod schemas.

**Location:** `src/validators/index.ts`

**Example Usage:**
```typescript
import { validateRequestBody } from '../../validators';
import { pingSchema } from '../../validators/ping.validator';

router.post('/endpoint', validateRequestBody(pingSchema), controller);
```

---

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

---

## 📜 License

This project is licensed under the ISC License - see the LICENSE file for details.

---

## 🆘 Troubleshooting

### Migration Error: "Unknown file extension '.ts'"

**Solution:** Ensure `.sequelizerc` points to `config.js` (not `.ts`):
```javascript
config: path.resolve('./src/config/config.js'),
```

### Database Connection Failed

**Solution:** Verify your `.env` file has correct credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=test_db
```

### Port Already in Use

**Solution:** Change the PORT in `.env`:
```env
PORT=3002
```

### Logs Not Creating

**Solution:** Ensure `logs/` directory exists:
```bash
mkdir logs
```

---

## 📞 Support

For issues, questions, or suggestions, please open an issue on the repository or contact the development team.

---

## 🎯 Next Steps

1. ✅ Set up environment variables (.env)
2. ✅ Create MySQL database
3. ✅ Run migrations: `npx sequelize-cli db:migrate`
4. ✅ Start development server: `npm run dev`
5. ✅ Test endpoints with Postman or cURL
6. 📝 Add your first API endpoint
7. 🗄️ Create models and migrations
8. ✔️ Add validation schemas
9. 📊 Implement business logic in controllers

Happy coding! 🚀
