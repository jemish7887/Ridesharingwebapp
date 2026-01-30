# Backend API Documentation

## 📋 Table of Contents
- [Overview](#overview)
- [Getting Started](#getting-started)
- [API Endpoints](#api-endpoints)
  - [User Registration](#user-registration)
- [Error Handling](#error-handling)
- [Environment Variables](#environment-variables)

---

## 🎯 Overview

This is a Node.js backend API for user authentication and management. Built with Express.js, MongoDB, and JWT authentication.

**Tech Stack:**
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT (JSON Web Tokens)
- Bcrypt (Password Hashing)
- Express Validator

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory:
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key_here
PORT=3000
```

3. Start the server:
```bash
# Development mode with auto-reload
npx nodemon

# OR production mode
node server.js
```

The server will start on `http://localhost:3000`

---

## 📡 API Endpoints

### User Registration

Register a new user account.

#### Endpoint
```
POST /users/register
```

#### Request Headers
```
Content-Type: application/json
```

#### Request Body

| Field | Type | Required | Description | Validation |
|-------|------|----------|-------------|------------|
| `fullname.firstname` | String | ✅ Yes | User's first name | Min 3 characters |
| `fullname.lastname` | String | ❌ No | User's last name | Min 3 characters (if provided) |
| `email` | String | ✅ Yes | User's email address | Valid email format |
| `password` | String | ✅ Yes | User's password | Min 6 characters |

#### Example Request

```json
{
  "fullname": {
    "firstname": "John",
    "lastname": "Doe"
  },
  "email": "john.doe@example.com",
  "password": "securePassword123"
}
```

#### Success Response

**Status Code:** `201 Created`

```json
{
  "user": {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "_id": "696c6f830bb208424a01795d",
    "__v": 0
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NmM2ZjgzMGJiMjA4NDI0YTAxNzk1ZCIsImlhdCI6MTc2ODcxNDExNSwiZXhwIjoxNzY4NzE3NzE1fQ.u34PFDxdt4lFYqspCuq4lwqKtLDFxoHq7pILjg0tQgI"
}
```

**Response Fields:**

| Field | Type | Description |
|-------|------|-------------|
| `user.firstName` | String | User's first name |
| `user.lastName` | String | User's last name |
| `user.email` | String | User's email address |
| `user._id` | String | Unique user ID (MongoDB ObjectId) |
| `user.__v` | Number | Version key (MongoDB) |
| `token` | String | JWT authentication token (expires in 1 hour) |

> **🔒 Security Note:** The password is never returned in the response. It is hashed and stored securely in the database.

#### Error Responses

##### Validation Error
**Status Code:** `400 Bad Request`

```json
{
  "errors": [
    {
      "msg": "First name must be at least 3 characters long",
      "param": "fullname.firstname",
      "location": "body"
    },
    {
      "msg": "Invalid email format",
      "param": "email",
      "location": "body"
    },
    {
      "msg": "Password must be at least 6 characters long",
      "param": "password",
      "location": "body"
    }
  ]
}
```

##### Server Error
**Status Code:** `500 Internal Server Error`

```json
{
  "error": "Error message describing what went wrong"
}
```

#### cURL Example

```bash
curl -X POST http://localhost:3000/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullname": {
      "firstname": "John",
      "lastname": "Doe"
    },
    "email": "john.doe@example.com",
    "password": "securePassword123"
  }'
```

#### JavaScript (Fetch) Example

```javascript
const registerUser = async () => {
  try {
    const response = await fetch('http://localhost:3000/users/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fullname: {
          firstname: 'John',
          lastname: 'Doe'
        },
        email: 'john.doe@example.com',
        password: 'securePassword123'
      })
    });

    const data = await response.json();
    
    if (response.ok) {
      console.log('Registration successful!');
      console.log('User:', data.user);
      console.log('Token:', data.token);
      
      // Store token for future requests
      localStorage.setItem('authToken', data.token);
    } else {
      console.error('Registration failed:', data.errors);
    }
  } catch (error) {
    console.error('Network error:', error);
  }
};

registerUser();
```

#### Axios Example

```javascript
const axios = require('axios');

const registerUser = async () => {
  try {
    const response = await axios.post('http://localhost:3000/users/register', {
      fullname: {
        firstname: 'John',
        lastname: 'Doe'
      },
      email: 'john.doe@example.com',
      password: 'securePassword123'
    });

    console.log('Registration successful!');
    console.log('User:', response.data.user);
    console.log('Token:', response.data.token);
    
    // Store token for future requests
    localStorage.setItem('authToken', response.data.token);
    
  } catch (error) {
    if (error.response) {
      // Server responded with error
      console.error('Registration failed:', error.response.data.errors);
    } else {
      // Network error
      console.error('Network error:', error.message);
    }
  }
};

registerUser();
```

---

## ⚠️ Error Handling

### Validation Errors (400)
Returned when the request data doesn't meet validation requirements:
- First name too short (< 3 characters)
- Last name too short (< 3 characters, if provided)
- Invalid email format
- Password too short (< 6 characters)

### Server Errors (500)
Returned when something goes wrong on the server:
- Database connection issues
- Duplicate email (user already exists)
- Internal server errors

---

## 🔐 Environment Variables

Create a `.env` file in the root directory with the following variables:

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/myapp` or `mongodb+srv://user:pass@cluster.mongodb.net/dbname` |
| `JWT_SECRET` | Secret key for JWT token generation | `your-super-secret-key-here` |
| `PORT` | Server port number | `3000` |

**Example `.env` file:**
```env
MONGO_URI=mongodb://localhost:27017/expense-tracker
JWT_SECRET=mySecretKey12345
PORT=3000
```

---

## 🔒 Security Features

1. **Password Hashing:** All passwords are hashed using bcrypt before storing in the database
2. **JWT Authentication:** Secure token-based authentication (tokens expire in 1 hour)
3. **Input Validation:** All inputs are validated before processing
4. **Password Exclusion:** Passwords are never returned in API responses
5. **CORS Enabled:** Cross-Origin Resource Sharing configured for frontend integration

---

## 📝 Notes

- The JWT token expires after **1 hour**. You'll need to implement token refresh logic for longer sessions.
- Passwords are hashed with bcrypt using 10 salt rounds.
- The `lastName` field is optional during registration.
- Email addresses should be unique (consider adding unique index in production).

---

## 🛠️ Testing with Postman

1. Open Postman
2. Create a new POST request
3. Set URL to: `http://localhost:3000/users/register`
4. Go to Headers tab, add:
   - Key: `Content-Type`
   - Value: `application/json`
5. Go to Body tab, select `raw` and `JSON`, paste:
```json
{
  "fullname": {
    "firstname": "Test",
    "lastname": "User"
  },
  "email": "test@example.com",
  "password": "password123"
}
```
6. Click **Send**
7. You should receive a 201 response with user data and token

---

## 📞 Support

For issues or questions, please contact the development team.

---

**Last Updated:** January 2026
