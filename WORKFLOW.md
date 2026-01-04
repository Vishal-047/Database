# Application Workflow Documentation

## Overview
This is a Node.js/Express REST API application that manages user data using MongoDB. The application follows the MVC (Model-View-Controller) pattern with middleware for logging and request processing.

---

## Application Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Client (Postman/Browser)                 │
└──────────────────────┬──────────────────────────────────────┘
                       │ HTTP Request
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                      index.js (Entry Point)                  │
│  • Express App Setup                                         │
│  • MongoDB Connection                                        │
│  • Middleware Configuration                                  │
│  • Route Registration                                        │
└──────────────────────┬──────────────────────────────────────┘
                       │
        ┌──────────────┴──────────────┐
        │                             │
        ▼                             ▼
┌───────────────┐          ┌──────────────────┐
│  Middleware   │          │     Routes       │
│  Stack        │          │                  │
└───────────────┘          └────────┬─────────┘
        │                            │
        │                            ▼
        │                  ┌──────────────────┐
        │                  │   Controllers    │
        │                  └────────┬─────────┘
        │                           │
        │                           ▼
        │                  ┌──────────────────┐
        │                  │     Models       │
        │                  └────────┬─────────┘
        │                           │
        └───────────────────────────┘
                           │
                           ▼
                  ┌──────────────────┐
                  │    MongoDB       │
                  │  (mock_users DB) │
                  └──────────────────┘
```

---

## File Structure

```
database/
├── index.js              # Entry point - Express app setup
├── connection.js         # MongoDB connection function
├── package.json          # Dependencies
├── api_log.txt          # Request logging file
│
├── middleware/
│   └── index.js         # Request logging middleware
│
├── routes/
│   └── user.js          # User routes (GET, POST, PATCH, DELETE)
│
├── controllers/
│   └── user.js          # Business logic handlers
│
└── models/
    └── user.js          # Mongoose schema and model
```

---

## Request Flow

### 1. Application Initialization

```
1. Load dependencies (express, mongoose, etc.)
2. Create Express app instance
3. Connect to MongoDB (mongodb://127.0.0.1:27017/mock_users)
4. Configure middleware stack
5. Register routes
6. Start server on PORT 8001
```

### 2. Middleware Execution Order

When a request arrives, middleware executes in the following order:

```
Request → express.json() → express.urlencoded() → Custom Logger → Route Handler → Controller → Model → Database → Response
```

**Detailed Middleware Stack:**

1. **express.json()** - Parses JSON request bodies
2. **express.urlencoded()** - Parses URL-encoded request bodies
3. **Custom Logger Middleware** - Logs request method and content-type
4. **logreqres Middleware** - Appends request details to api_log.txt
5. **Route Handler** - Matches URL pattern and executes controller

### 3. Request Processing Flow

```
┌──────────────────────────────────────────────────────────────┐
│                      HTTP Request Arrives                     │
│                    (e.g., GET /api/user)                      │
└───────────────────────────┬──────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────┐
│ Step 1: Body Parsing                                         │
│ • express.json() parses JSON bodies                          │
│ • express.urlencoded() parses form data                      │
└───────────────────────────┬──────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────┐
│ Step 2: Custom Logging Middleware                            │
│ • Logs METHOD and CONTENT-TYPE to console                    │
└───────────────────────────┬──────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────┐
│ Step 3: Request Logger Middleware                            │
│ • Appends timestamp, method, path to api_log.txt             │
│ • Format: timestamp, METHOD, /path                           │
└───────────────────────────┬──────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────┐
│ Step 4: Route Matching                                       │
│ • /api/user → userRoute (routes/user.js)                     │
│ • /user → mobUser controller (direct)                        │
└───────────────────────────┬──────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────┐
│ Step 5: Controller Execution                                 │
│ • Executes appropriate handler function                      │
│ • Validates request data                                     │
│ • Performs business logic                                    │
└───────────────────────────┬──────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────┐
│ Step 6: Model Interaction                                    │
│ • Uses Mongoose model (userdata)                             │
│ • Performs database operations                               │
└───────────────────────────┬──────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────┐
│ Step 7: MongoDB Query                                        │
│ • Executes query on mock_users database                      │
│ • Collection: userdatas (Mongoose pluralizes)                │
└───────────────────────────┬──────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────┐
│ Step 8: Response Sent                                        │
│ • Controller sends JSON/HTML response                        │
│ • Status code and data returned to client                    │
└──────────────────────────────────────────────────────────────┘
```

---

## API Endpoints

### REST API Endpoints (`/api/user`)

| Method | Endpoint | Controller | Description |
|--------|----------|------------|-------------|
| GET | `/api/user` | `handleallUser` | Get all users |
| POST | `/api/user` | `handlecreateUser` | Create a new user |
| GET | `/api/user/:id` | `handleUserById` | Get user by ID |
| PATCH | `/api/user/:id` | `handleUpdateUserById` | Update user by ID |
| DELETE | `/api/user/:id` | `handleDeleteUserById` | Delete user by ID |

### Web View Endpoint

| Method | Endpoint | Controller | Description |
|--------|----------|------------|-------------|
| GET | `/user` | `mobUser` | Get HTML list of users |

---

## Detailed Endpoint Workflows

### 1. GET /api/user (Get All Users)

```
Request → Middleware → Routes → handleallUser Controller
  → userdata.find({}) → MongoDB Query
  → Returns JSON array of all users
```

**Controller Logic:**
- Fetches all documents from `userdatas` collection
- Returns JSON response with user array

---

### 2. POST /api/user (Create User)

```
Request → Middleware → Routes → handlecreateUser Controller
  → Validates request body (first_name, email, gender required)
  → userdata.create() → MongoDB Insert
  → Returns created user document (201 status)
```

**Validation:**
- Checks if request body exists
- Validates required fields: `first_name`, `email`, `gender`
- `last_name` is optional

**Controller Logic:**
- Creates new user document
- Returns created user with 201 status code

---

### 3. GET /api/user/:id (Get User by ID)

```
Request → Middleware → Routes → handleUserById Controller
  → Validates ObjectId format
  → userdata.findById(id) → MongoDB Query
  → Returns user document or 404 error
```

**Validation:**
- Validates MongoDB ObjectId format
- Returns 400 if invalid ID format
- Returns 404 if user not found

---

### 4. PATCH /api/user/:id (Update User)

```
Request → Middleware → Routes → handleUpdateUserById Controller
  → Validates ObjectId format
  → userdata.findByIdAndUpdate(id, req.body) → MongoDB Update
  → Returns updated user document or 404 error
```

**Update Options:**
- `new: true` - Returns updated document
- `runValidators: true` - Applies schema validation

**Validation:**
- Validates ObjectId format
- Updates only provided fields (partial update)
- Returns 404 if user not found

---

### 5. DELETE /api/user/:id (Delete User)

```
Request → Middleware → Routes → handleDeleteUserById Controller
  → Validates ObjectId format
  → userdata.findByIdAndDelete(id) → MongoDB Delete
  → Returns deleted user document or 404 error
```

**Validation:**
- Validates ObjectId format
- Returns 404 if user not found
- Returns 200 with deleted user details on success

---

### 6. GET /user (HTML View)

```
Request → Middleware → mobUser Controller
  → userdata.find({}) → MongoDB Query
  → Generates HTML list
  → Returns HTML response
```

**Controller Logic:**
- Fetches all users
- Generates HTML unordered list
- Format: `<li>first_name - email</li>`
- Returns HTML response

---

## Database Schema

### User Model (`models/user.js`)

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

**Collection Name:** `userdatas` (Mongoose automatically pluralizes "userdata")

**Database:** `mock_users`

---

## Error Handling

### Status Codes

- **200** - Success (GET, PATCH, DELETE)
- **201** - Created (POST)
- **400** - Bad Request (Invalid ObjectId, Missing required fields)
- **404** - Not Found (User not found, Invalid userID)

### Error Responses

```json
// Invalid ObjectId
{
  "status": "Invalid user id: <id>"
}

// User Not Found
{
  "status": "Unable to find the user with id <id>"
}

// Missing Fields
{
  "error": "All fields required"
}
```

---

## Request Logging

All requests are logged to `api_log.txt` with the following format:

```
timestamp, METHOD, /path
```

Example:
```
1767102230944, POST, /api/user
1767526769235, DELETE, /api/user/6953d7b20eb0ea69978d88ee
```

---

## Connection Details

- **Server Port:** 8001
- **MongoDB URL:** mongodb://127.0.0.1:27017/mock_users
- **Database:** mock_users
- **Collection:** userdatas

---

## Development Notes

1. The application uses Express 5.x and Mongoose 9.x
2. Middleware processes requests in sequential order
3. Routes are modularized using Express Router
4. Controllers handle business logic separately from routes
5. Models define database schema and structure
6. All API endpoints return JSON except `/user` which returns HTML

---

## Usage Example

### Starting the Server

```bash
npm start
# or
node index.js
```

### Sample API Requests

```bash
# Get all users
GET http://localhost:8001/api/user

# Create user
POST http://localhost:8001/api/user
Content-Type: application/json
{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com",
  "gender": "male"
}

# Get user by ID
GET http://localhost:8001/api/user/6953d7b20eb0ea69978d88ee

# Update user
PATCH http://localhost:8001/api/user/6953d7b20eb0ea69978d88ee
Content-Type: application/json
{
  "last_name": "Smith"
}

# Delete user
DELETE http://localhost:8001/api/user/6953d7b20eb0ea69978d88ee

# HTML view
GET http://localhost:8001/user
```

