# API Documentation

Base URL: `http://localhost:3000/api`

## Authentication

All endpoints except `/auth/register` and `/auth/login` require authentication via Bearer token.

Include token in header: `Authorization: Bearer <token>`

### Register User
```
POST /auth/register
```
Body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "viewer"
}
```
Response: `201 Created`

### Login
```
POST /auth/login
```
Body:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
Response: `200 OK` with token

### Get Current User
```
GET /auth/me
```
Response: `200 OK` with user data

## Financial Records

### Create Record (Admin only)
```
POST /records
```
Body:
```json
{
  "amount": 1000,
  "type": "income",
  "category": "Salary",
  "date": "2024-01-15",
  "notes": "Monthly salary"
}
```
Response: `201 Created`

### Get All Records (Analyst, Admin)
```
GET /records?page=1&limit=10&type=income&category=Salary&startDate=2024-01-01&endDate=2024-12-31&search=salary
```
Query Parameters:
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10, max: 100)
- `type`: Filter by income/expense
- `category`: Filter by category
- `startDate`: Filter from date (ISO 8601)
- `endDate`: Filter to date (ISO 8601)
- `search`: Search in category and notes

Response: `200 OK` with paginated records

### Get Single Record (Analyst, Admin)
```
GET /records/:id
```
Response: `200 OK` with record details

### Update Record (Admin only)
```
PUT /records/:id
```
Body: (all fields optional)
```json
{
  "amount": 1200,
  "type": "income",
  "category": "Bonus",
  "notes": "Year-end bonus"
}
```
Response: `200 OK` with updated record

### Delete Record (Admin only)
```
DELETE /records/:id
```
Response: `200 OK` (soft delete)

### Get Dashboard Summary (All roles)
```
GET /records/dashboard?startDate=2024-01-01&endDate=2024-12-31
```
Response:
```json
{
  "success": true,
  "data": {
    "totalIncome": 50000,
    "totalExpense": 30000,
    "netBalance": 20000,
    "categoryTotals": [
      { "type": "income", "category": "Salary", "total": 40000 },
      { "type": "expense", "category": "Rent", "total": 12000 }
    ],
    "recentActivity": []
  }
}
```

### Get Trends (Analyst, Admin)
```
GET /records/trends?period=monthly
```
Query Parameters:
- `period`: "monthly" or "weekly"

Response: `200 OK` with trend data

## User Management (Admin only)

### Get All Users
```
GET /users?page=1&limit=10
```
Response: `200 OK` with paginated users

### Get Single User
```
GET /users/:id
```
Response: `200 OK` with user details

### Update User
```
PUT /users/:id
```
Body:
```json
{
  "role": "analyst",
  "status": "active"
}
```
Response: `200 OK` with updated user

### Delete User
```
DELETE /users/:id
```
Response: `200 OK`

## Error Responses

All errors follow this format:
```json
{
  "success": false,
  "message": "Error description",
  "errors": []
}
```

Status Codes:
- `400`: Bad Request (validation errors)
- `401`: Unauthorized (missing/invalid token)
- `403`: Forbidden (insufficient permissions)
- `404`: Not Found
- `429`: Too Many Requests (rate limit exceeded)
- `500`: Internal Server Error

## Rate Limits

- General endpoints: 100 requests per 15 minutes
- Auth endpoints: 5 requests per 15 minutes
