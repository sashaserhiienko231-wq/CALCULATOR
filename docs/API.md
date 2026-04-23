# API Documentation

This document provides comprehensive information about the Calculator Pro API endpoints, authentication, and usage examples.

## 🌐 Base URL

```
Development: http://localhost:5000/api
Production: https://api.calculator-app.com/api
```

## 🔐 Authentication

The API uses JWT (JSON Web Token) authentication. Include the token in the `Authorization` header:

```http
Authorization: Bearer <your-jwt-token>
```

### Getting a Token

1. **Register a new user**
```http
POST /api/auth/register
```

2. **Login with existing user**
```http
POST /api/auth/login
```

### Token Refresh

Tokens are valid for 7 days. Use the refresh endpoint to get a new token:

```http
POST /api/auth/refresh
```

## 📋 Endpoints

### Authentication Routes

#### POST /api/auth/register
Register a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user-uuid",
      "email": "user@example.com",
      "name": "John Doe",
      "createdAt": "2023-12-01T10:00:00.000Z",
      "updatedAt": "2023-12-01T10:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Responses:**
- `400` - Validation errors
- `409` - User already exists

---

#### POST /api/auth/login
Authenticate a user and receive a JWT token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user-uuid",
      "email": "user@example.com",
      "name": "John Doe",
      "createdAt": "2023-12-01T10:00:00.000Z",
      "updatedAt": "2023-12-01T10:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Responses:**
- `400` - Validation errors
- `401` - Invalid credentials

---

#### GET /api/auth/me
Get the current authenticated user's information.

**Headers:**
```http
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "user-uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2023-12-01T10:00:00.000Z",
    "updatedAt": "2023-12-01T10:00:00.000Z"
  }
}
```

**Error Responses:**
- `401` - No token provided
- `401` - Invalid token
- `404` - User not found

---

#### POST /api/auth/refresh
Refresh the JWT token.

**Headers:**
```http
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

#### POST /api/auth/logout
Logout the current user (client-side token removal).

**Headers:**
```http
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

### Calculator Routes

#### POST /api/calculations/evaluate
Evaluate a mathematical expression.

**Request Body:**
```json
{
  "expression": "2 + 2 * 3"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "expression": "2 + 2 * 3",
    "result": 8
  }
}
```

**Error Responses:**
- `400` - Invalid expression
- `429` - Rate limit exceeded

---

#### POST /api/calculations
Save a calculation to the user's history.

**Headers:**
```http
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "expression": "2 + 2 * 3",
  "result": 8,
  "explanation": "Step-by-step explanation...",
  "isFavorite": false
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "calc-uuid",
    "expression": "2 + 2 * 3",
    "result": 8,
    "explanation": "Step-by-step explanation...",
    "isFavorite": false,
    "userId": "user-uuid",
    "createdAt": "2023-12-01T10:00:00.000Z",
    "updatedAt": "2023-12-01T10:00:00.000Z"
  }
}
```

---

#### GET /api/calculations
Get the user's calculation history.

**Headers:**
```http
Authorization: Bearer <token>
```

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 20, max: 100)
- `favorite` (optional): Filter by favorite status (true/false)

**Response (200):**
```json
{
  "success": true,
  "data": {
    "calculations": [
      {
        "id": "calc-uuid",
        "expression": "2 + 2 * 3",
        "result": 8,
        "explanation": "Step-by-step explanation...",
        "isFavorite": false,
        "userId": "user-uuid",
        "createdAt": "2023-12-01T10:00:00.000Z",
        "updatedAt": "2023-12-01T10:00:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 150,
      "pages": 8
    }
  }
}
```

---

#### GET /api/calculations/:id
Get a specific calculation by ID.

**Headers:**
```http
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "calc-uuid",
    "expression": "2 + 2 * 3",
    "result": 8,
    "explanation": "Step-by-step explanation...",
    "isFavorite": false,
    "userId": "user-uuid",
    "createdAt": "2023-12-01T10:00:00.000Z",
    "updatedAt": "2023-12-01T10:00:00.000Z"
  }
}
```

**Error Responses:**
- `404` - Calculation not found

---

#### PUT /api/calculations/:id
Update a calculation.

**Headers:**
```http
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "expression": "2 + 2 * 3",
  "result": 8,
  "explanation": "Updated explanation...",
  "isFavorite": true
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "calc-uuid",
    "expression": "2 + 2 * 3",
    "result": 8,
    "explanation": "Updated explanation...",
    "isFavorite": true,
    "userId": "user-uuid",
    "createdAt": "2023-12-01T10:00:00.000Z",
    "updatedAt": "2023-12-01T11:00:00.000Z"
  }
}
```

---

#### DELETE /api/calculations/:id
Delete a calculation.

**Headers:**
```http
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Calculation deleted successfully"
}
```

---

#### POST /api/calculations/explain
Get an AI-powered explanation for a mathematical expression.

**Headers:**
```http
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "expression": "2 + 2 * 3"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "expression": "2 + 2 * 3",
    "result": 8,
    "explanation": "**Mathematical Explanation for: 2 + 2 * 3**\n\n**Solution Steps:**\n1. Original expression: 2 + 2 * 3\n2. Step 1: Perform multiplication: 2 * 3 = 6\n3. Step 2: Perform addition: 2 + 6 = 8\n4. Final result: 8\n\n**Method Used:**\nThis calculation follows the standard order of operations (PEMDAS/BODMAS)..."
  }
}
```

---

#### POST /api/calculations/parse-voice
Parse voice input into a mathematical expression.

**Headers:**
```http
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "transcript": "two plus three times four"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "expression": "2 + 3 * 4"
  }
}
```

**Error Responses:**
- `400` - Unable to parse voice input

## 🔌 WebSocket Events

The API supports real-time synchronization via WebSocket connections.

### Connection

Connect to the WebSocket server:

```javascript
const socket = io('http://localhost:5000', {
  auth: {
    token: 'your-jwt-token'
  }
});
```

### Events

#### Client → Server

##### calculation
Share a calculation with other connected clients.

```javascript
socket.emit('calculation', {
  expression: '2 + 2',
  result: 4,
  timestamp: '2023-12-01T10:00:00.000Z'
});
```

##### favorite_toggle
Toggle the favorite status of a calculation.

```javascript
socket.emit('favorite_toggle', {
  id: 'calc-uuid',
  isFavorite: true
});
```

##### history_clear
Clear the calculation history.

```javascript
socket.emit('history_clear');
```

##### typing
Broadcast typing status.

```javascript
socket.emit('typing', {
  isTyping: true
});
```

#### Server → Client

##### calculation_sync
Receive a calculation from another client.

```javascript
socket.on('calculation_sync', (data) => {
  console.log('New calculation:', data);
  // data: { expression, result, userId, timestamp }
});
```

##### favorite_sync
Receive favorite status updates.

```javascript
socket.on('favorite_sync', (data) => {
  console.log('Favorite updated:', data);
  // data: { id, isFavorite, userId, timestamp }
});
```

##### history_cleared
Receive notification when history is cleared.

```javascript
socket.on('history_cleared', (data) => {
  console.log('History cleared by:', data.userId);
  // data: { userId, timestamp }
});
```

##### user_typing
Receive typing status from other users.

```javascript
socket.on('user_typing', (data) => {
  console.log('User typing:', data);
  // data: { userId, isTyping, timestamp }
});
```

## 🚫 Error Responses

All endpoints return consistent error responses:

```json
{
  "success": false,
  "error": "Error message description"
}
```

### Common HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (authentication required)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `409` - Conflict (resource already exists)
- `422` - Unprocessable Entity (validation failed)
- `429` - Too Many Requests (rate limit exceeded)
- `500` - Internal Server Error

### Rate Limiting

API endpoints are rate-limited to prevent abuse:

- **Authentication endpoints**: 5 requests per minute
- **Calculation endpoints**: 100 requests per minute
- **WebSocket connections**: 10 connections per minute

Rate limit headers are included in responses:

```http
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 99
X-RateLimit-Reset: 1638360000
```

## 📝 Examples

### JavaScript/Node.js

```javascript
const axios = require('axios');

// Login
const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
  email: 'user@example.com',
  password: 'password123'
});

const token = loginResponse.data.data.token;

// Evaluate expression
const calcResponse = await axios.post('http://localhost:5000/api/calculations/evaluate', {
  expression: '2 + 2 * 3'
}, {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});

console.log(calcResponse.data.data.result); // 8
```

### Python

```python
import requests

# Login
login_response = requests.post('http://localhost:5000/api/auth/login', json={
    'email': 'user@example.com',
    'password': 'password123'
})

token = login_response.json()['data']['token']

# Evaluate expression
calc_response = requests.post('http://localhost:5000/api/calculations/evaluate', 
    json={'expression': '2 + 2 * 3'},
    headers={'Authorization': f'Bearer {token}'}
)

print(calc_response.json()['data']['result'])  # 8
```

### cURL

```bash
# Login
TOKEN=$(curl -s -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}' | \
  jq -r '.data.token')

# Evaluate expression
curl -X POST http://localhost:5000/api/calculations/evaluate \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"expression":"2 + 2 * 3"}'
```

## 🧪 Testing

### Postman Collection

Import the following Postman collection for easy API testing:

```json
{
  "info": {
    "name": "Calculator Pro API",
    "description": "API collection for Calculator Pro"
  },
  "variable": [
    {
      "key": "baseUrl",
      "value": "http://localhost:5000/api"
    },
    {
      "key": "token",
      "value": ""
    }
  ],
  "item": [
    {
      "name": "Auth",
      "item": [
        {
          "name": "Register",
          "request": {
            "method": "POST",
            "header": [
              {
                "key": "Content-Type",
                "value": "application/json"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"test@example.com\",\n  \"password\": \"password123\",\n  \"name\": \"Test User\"\n}"
            },
            "url": "{{baseUrl}}/auth/register"
          }
        },
        {
          "name": "Login",
          "request": {
            "method": "POST",
            "header": [
              {
                "key": "Content-Type",
                "value": "application/json"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"test@example.com\",\n  \"password\": \"password123\"\n}"
            },
            "url": "{{baseUrl}}/auth/login"
          },
          "event": [
            {
              "listen": "test",
              "script": {
                "exec": [
                  "if (pm.response.code === 200) {",
                  "  const response = pm.response.json();",
                  "  pm.collectionVariables.set('token', response.data.token);",
                  "}"
                ]
              }
            }
          ]
        }
      ]
    }
  ]
}
```

## 🔧 SDKs and Libraries

### JavaScript SDK

```javascript
import CalculatorAPI from '@calculator-pro/sdk';

const api = new CalculatorAPI({
  baseURL: 'http://localhost:5000/api',
  token: 'your-jwt-token'
});

// Evaluate expression
const result = await api.evaluate('2 + 2 * 3');
console.log(result); // 8

// Save calculation
const calculation = await api.saveCalculation({
  expression: '2 + 2 * 3',
  result: 8,
  isFavorite: false
});

// Get history
const history = await api.getHistory({ page: 1, limit: 20 });
```

## 📊 Monitoring

### Health Check

Monitor API health:

```http
GET /health
```

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2023-12-01T10:00:00.000Z",
  "uptime": 3600
}
```

### Metrics

Prometheus metrics are available at:

```http
GET /metrics
```

## 🆘 Support

For API support:

- **Documentation**: [API Reference](https://docs.calculator-app.com/api)
- **Issues**: [GitHub Issues](https://github.com/your-username/calculator/issues)
- **Email**: api-support@calculator-app.com
- **Status**: [API Status Page](https://status.calculator-app.com)

## 📚 Additional Resources

- [Authentication Guide](AUTHENTICATION.md)
- [WebSocket Documentation](WEBSOCKET.md)
- [Rate Limiting Guide](RATE_LIMITING.md)
- [Error Handling Guide](ERROR_HANDLING.md)
