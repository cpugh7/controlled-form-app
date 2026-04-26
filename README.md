# Controlled Form App

## Project Overview

This project is a full stack application built with React, Node.js, Express, and DynamoDB. It demonstrates controlled user input, real-time validation, async data persistence, Docker containerization, and database querying using a Global Secondary Index.

The application allows users to submit a form with name, email, phone number, and category. The form validates input as the user types and prevents submission until all fields are valid. Submitted data is stored in a DynamoDB table and displayed in a list with filtering options.

---

## Features

• Controlled React form using state
• Real-time field validation with error messages
• Form-level validation that disables submission until valid
• Save status indicators (READY, SAVING, SUCCESS, ERROR)
• 5 second simulated API delay to show loading state
• Express backend API
• DynamoDB Local database
• Global Secondary Index for category filtering
• Docker and Docker Compose setup
• DynamoDB Admin UI for database viewing
• API unit testing support

---

## Technologies Used

• React
• Vite
• JavaScript
• Node.js
• Express
• DynamoDB Local
• AWS SDK
• Docker
• Docker Compose
• Jest
• Supertest

---

## Project Structure

```text
controlled-form-app
│
├── api
│   ├── src
│   │   ├── db.js
│   │   ├── server.js
│   │   └── signupRoutes.js
│   ├── package.json
│   └── Dockerfile
│
├── src
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── public
├── index.html
├── package.json
├── Dockerfile
├── docker-compose.yml
└── vite.config.js
```

---

## How to Run the Project

Clone the repository:

```bash
git clone YOUR_GITHUB_LINK_HERE
```

Move into the project folder:

```bash
cd controlled-form-app
```

Run the application:

```bash
docker compose up --build
```

---

## Application URLs

Frontend:

```text
http://localhost:5173
```

API:

```text
http://localhost:5000/api/signups
```

DynamoDB Admin:

```text
http://localhost:8001
```

---

## API Routes

Get all signups:

```text
GET /api/signups
```

Create a signup:

```text
POST /api/signups
```

Filter by category:

```text
GET /api/signups/category/:category
```

---

## Validation Rules

• Name is required
• Email must be valid format
• Phone must be exactly 10 digits
• Category is required

---

## Category Filtering

The DynamoDB table includes a Global Secondary Index named CategoryIndex. This allows the application to query and filter users by category without scanning the entire table.

---

## Demo Expectations

The application demonstrates:

• Real-time validation while typing
• Disabled submit button until valid
• Loading state during submission
• Data persistence to DynamoDB
• Display of submitted users
• Filtering by category

---

## Common Issues and Fixes

### API Connection Refused Error

If you see:

```text
Failed to fetch
ERR_CONNECTION_REFUSED
```

This means the API container is not running or the port is incorrect.

Fix:

```bash
docker compose up --build
```

Then check:

```bash
docker ps
```

You should see:

```text
controlled-form-ui
controlled-form-api
dynamo-admin
dynamodb
```

Make sure your frontend API matches your port:

```js
const API_URL = "http://localhost:5000/api";
```

---

### Port Already Allocated Error

If you see:

```text
Bind for 0.0.0.0:5000 failed
```

or

```text
Bind for 0.0.0.0:8000 failed
```

Fix:

```bash
docker compose down
docker ps
docker stop <container_name>
docker rm <container_name>
```

Then restart:

```bash
docker compose up --build
```

---

### DynamoDB Admin Not Loading

Do NOT use:

```text
http://0.0.0.0:8001
```

Use:

```text
http://localhost:8001
```

---

### Empty API Response

If you see:

```json
[]
```

That means there is no data yet.

Submit the form in the frontend to add data.

---

### API Not Running

If the API container is missing:

```bash
docker compose up api
```

---

### Important Note

Do not close the terminal running Docker.
If you close it, all containers will stop and the app will not work.

---

## Author

Carvin Pugh
