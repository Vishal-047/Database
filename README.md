# User Management REST API

A Node.js/Express REST API application for managing user data with MongoDB. This application provides CRUD operations for users and follows the MVC (Model-View-Controller) architecture pattern.

## Features

- ✅ RESTful API endpoints for user management
- ✅ MongoDB database integration
- ✅ Request logging middleware
- ✅ Input validation
- ✅ HTML view for mobile/browser access
- ✅ Error handling with appropriate status codes

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Mongoose** - MongoDB object modeling
- **MongoDB** - NoSQL database

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm (Node Package Manager)

## Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd database
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Make sure MongoDB is running:**
   ```bash
   # MongoDB should be running on localhost:27017
   # Start MongoDB service on your system
   ```

4. **Start the server:**
   ```bash
   npm start
   ```
   
   Or if you don't have nodemon:
   ```bash
   node index.js
   ```

5. **Server will start on port 8001:**
   ```
   Server started at port 8001
   MongoDB connected
   ```

## Project Structure

```
database/
├── index.js              # Entry point - Express app setup
├── connection.js         # MongoDB connection configuration
├── package.json          # Dependencies and scripts
├── api_log.txt          # Request logging file (auto-generated)
├── README.md            # This file
├── WORKFLOW.md          # Detailed workflow documentation
│
├── middleware/
│   └── index.js         # Request logging middleware
│
├── routes/
│   └── user.js          # User API routes
│
├── controllers/
│   └── user.js          # Business logic handlers
│
└── models/
    └── user.js          # Mongoose schema and model
```

## API Endpoints

### Base URL
```
http://localhost:8001
```

### REST API Endpoints

#### 1. Get All Users
```http
GET /api/user
```

**Response:**
```json
[
  {
    "_id": "6953d7175c5fd0166380bb73",
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "gender": "male",
    "createdAt": "2026-01-04T10:00:00.000Z",
    "updatedAt": "2026-01-04T10:00:00.000Z",
    "__v": 0
  }
]
```

---

#### 2. Create New User
```http
POST /api/user
Content-Type: application/json
```

**Request Body:**
```json
{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com",
  "gender": "male"
}
```

**Required Fields:** `first_name`, `email`, `gender`  
**Optional Fields:** `last_name`

**Response (201 Created):**
```json
{
  "_id": "6953d7175c5fd0166380bb73",
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com",
  "gender": "male",
  "createdAt": "2026-01-04T10:00:00.000Z",
  "updatedAt": "2026-01-04T10:00:00.000Z",
  "__v": 0
}
```

---

#### 3. Get User by ID
```http
GET /api/user/:id
```

**Example:**
```http
GET /api/user/6953d7175c5fd0166380bb73
```

**Response (200 OK):**
```json
{
  "_id": "6953d7175c5fd0166380bb73",
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com",
  "gender": "male",
  "createdAt": "2026-01-04T10:00:00.000Z",
  "updatedAt": "2026-01-04T10:00:00.000Z",
  "__v": 0
}
```

**Error Responses:**
- `400 Bad Request` - Invalid ObjectId format
- `404 Not Found` - User not found

---

#### 4. Update User
```http
PATCH /api/user/:id
Content-Type: application/json
```

**Example:**
```http
PATCH /api/user/6953d7175c5fd0166380bb73
```

**Request Body (all fields optional):**
```json
{
  "first_name": "Jane",
  "last_name": "Smith",
  "email": "jane@example.com",
  "gender": "female"
}
```

**Response (200 OK):**
```json
{
  "status": "Successfully Updated: ",
  "user": {
    "_id": "6953d7175c5fd0166380bb73",
    "first_name": "Jane",
    "last_name": "Smith",
    "email": "jane@example.com",
    "gender": "female",
    "createdAt": "2026-01-04T10:00:00.000Z",
    "updatedAt": "2026-01-04T10:30:00.000Z",
    "__v": 0
  }
}
```

**Error Responses:**
- `400 Bad Request` - Invalid ObjectId format
- `404 Not Found` - User not found

---

#### 5. Delete User
```http
DELETE /api/user/:id
```

**Example:**
```http
DELETE /api/user/6953d7175c5fd0166380bb73
```

**Response (200 OK):**
```json
{
  "status": "User deleted Successfully",
  "Details": {
    "_id": "6953d7175c5fd0166380bb73",
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "gender": "male",
    "createdAt": "2026-01-04T10:00:00.000Z",
    "updatedAt": "2026-01-04T10:00:00.000Z",
    "__v": 0
  }
}
```

**Error Responses:**
- `404 Not Found` - Invalid userID or user not found

---

### Web View Endpoint

#### HTML User List
```http
GET /user
```

Returns an HTML page with a list of all users in a simple list format.

**Response:**
```html
<ul>
  <li>John - john@example.com</li>
  <li>Jane - jane@example.com</li>
</ul>
```

---

## Usage Examples

### Using cURL

```bash
# Get all users
curl http://localhost:8001/api/user

# Create a new user
curl -X POST http://localhost:8001/api/user \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "gender": "male"
  }'

# Get user by ID
curl http://localhost:8001/api/user/6953d7175c5fd0166380bb73

# Update user
curl -X PATCH http://localhost:8001/api/user/6953d7175c5fd0166380bb73 \
  -H "Content-Type: application/json" \
  -d '{
    "last_name": "Smith"
  }'

# Delete user
curl -X DELETE http://localhost:8001/api/user/6953d7175c5fd0166380bb73
```

### Using Postman

1. Import the endpoints or create requests manually
2. Set the base URL: `http://localhost:8001`
3. Use the endpoints listed above
4. For POST/PATCH requests, set Content-Type to `application/json` in headers

---

## Database Configuration

- **Database Name:** `mock_users`
- **Collection Name:** `userdatas` (Mongoose automatically pluralizes)
- **Connection String:** `mongodb://127.0.0.1:27017/mock_users`

### User Schema

```javascript
{
  first_name: String (required),
  last_name: String (optional),
  email: String (required, unique),
  gender: String (required),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

---

## Request Logging

All requests are automatically logged to `api_log.txt` with the following format:

```
timestamp, METHOD, /path
```

Example:
```
1767102230944, POST, /api/user
1767526769235, DELETE, /api/user/6953d7b20eb0ea69978d88ee
1767527593451, GET, /api/user
```

---

## Error Handling

The API returns appropriate HTTP status codes:

- **200 OK** - Successful GET, PATCH, DELETE requests
- **201 Created** - Successful POST request
- **400 Bad Request** - Invalid request data or ObjectId format
- **404 Not Found** - Resource not found

### Error Response Format

```json
{
  "status": "Error message here"
}
```

or

```json
{
  "error": "Error message here"
}
```

---

## Dependencies

- **express** ^5.2.1 - Web framework for Node.js
- **mongoose** ^9.1.0 - MongoDB object modeling
- **multer** ^2.0.2 - File upload middleware
- **nodemon** ^3.1.11 - Development server auto-reload

## Development

The project uses `nodemon` for development, which automatically restarts the server when files change.

```bash
npm start
```

---

## Notes

- The server runs on port **8001** by default
- MongoDB must be running before starting the server
- The `api_log.txt` file is automatically created and updated
- Email addresses must be unique (enforced by schema)
- ObjectId validation is performed for all ID-based operations

---

## Troubleshooting

### Connection Refused Error

If you get `ECONNREFUSED` error:
- Make sure MongoDB is running
- Check if the server is running on port 8001
- Verify the MongoDB connection string

### Port Already in Use

If port 8001 is already in use:
- Change the PORT variable in `index.js`
- Or stop the process using port 8001

### Database Connection Issues

- Ensure MongoDB service is running
- Check MongoDB connection string in `index.js`
- Verify MongoDB is accessible at `127.0.0.1:27017`

---

## License

ISC

---

## Author

Created as a Node.js/Express learning project.

For detailed workflow documentation, see [WORKFLOW.md](./WORKFLOW.md)

