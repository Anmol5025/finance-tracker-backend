# Finance Data Processing and Access Control Dashboard - Backend

A comprehensive backend system for managing financial records with role-based access control, built with Node.js, Express, and MongoDB.

## Features

- JWT-based authentication
- Role-based access control (Viewer, Analyst, Admin)
- Financial record management (CRUD operations)
- Dashboard with summary statistics
- Pagination and search functionality
- Soft delete for records
- Rate limiting
- Input validation
- Comprehensive test coverage

## Tech Stack

- Node.js & Express
- MongoDB & Mongoose
- JWT for authentication
- bcryptjs for password hashing
- express-validator for validation
- express-rate-limit for rate limiting
- Jest & Supertest for testing

## Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/finance-dashboard
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRE=7d
NODE_ENV=development
```

5. Start MongoDB service

6. Run the application:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## Testing

Before running tests, ensure:
1. MongoDB is running on `localhost:27017`
2. Create `.env.test` file (already provided)

Run tests:
```bash
npm test
```

The tests will:
- Use a separate test database (`finance-test`)
- Clean up data after each test
- Test authentication, authorization, and CRUD operations
- Generate coverage report

If tests fail with connection errors:
1. Verify MongoDB is running: `mongosh` or check your MongoDB service
2. Check MongoDB is accessible at `mongodb://localhost:27017`
3. Ensure no firewall is blocking the connection

## Project Structure

```
src/
├── config/          # Database configuration
├── controllers/     # Request handlers
├── middleware/      # Auth, validation, error handling
├── models/          # Mongoose schemas
├── routes/          # API routes
├── services/        # Business logic
├── utils/           # Validators and utilities
├── app.js           # Express app setup
└── server.js        # Server entry point
tests/               # Test files
```

## Access Control

### Roles and Permissions

- Viewer: Read dashboard data only
- Analyst: Read records and dashboard summaries
- Admin: Full CRUD access to records and user management

## API Endpoints

See API_DOCUMENTATION.md for detailed endpoint information.

## Design Decisions

1. Service Layer Pattern: Business logic separated from controllers for better testability
2. Soft Delete: Records marked as deleted rather than removed from database
3. JWT Authentication: Stateless authentication for scalability
4. Role-based Middleware: Flexible authorization system
5. Validation Layer: Input validation before processing
6. Rate Limiting: Protection against abuse
7. Pagination: Efficient data retrieval for large datasets

## Assumptions

- Single currency system (no multi-currency support)
- Date ranges are inclusive
- Soft-deleted records excluded from all queries by default
- Admin users can manage all users except themselves
- Categories are free-text (no predefined list)
