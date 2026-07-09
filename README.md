# Envobyte Backend Internship Assignment

## Overview

This project is my solution for the **Envobyte Backend Internship Assignment**.

The assignment was implemented using **Node.js**, **Express.js**, **MongoDB Atlas**, and **Mongoose** while following the same functional requirements described in the assignment.

---

# Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Nodemon
- dotenv

---

# Project Setup

## 1. Clone the repository

```bash
git clone <your-github-repository-url>
cd envobyte-backend-assignment
```

## 2. Install dependencies

```bash
npm install
```

## 3. Create environment variables

Create a `.env` file in the project root.

Example:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
```

## 4. Start the server

Development mode

```bash
npm run dev
```

Production mode

```bash
npm start
```

Server will run on:

```
http://localhost:5001
```

---

# Implemented Features

## Contact APIs

### Create Contact

```
POST /api/contacts
```

### Get All Contacts

```
GET /api/contacts
```

Supports:

- Search
- Favorite filtering

Examples

```
GET /api/contacts?search=imam
GET /api/contacts?favorite=1
GET /api/contacts?favorite=1&search=imam
```

### Get Contact by ID

```
GET /api/contacts/:id
```

### Get Favorite Contacts

```
GET /api/contacts/favorites
```

### Mark Favorite

```
POST /api/contacts/:id/favorite
```

### Remove Favorite

```
DELETE /api/contacts/:id/favorite
```

### Toggle Favorite

```
PATCH /api/contacts/:id/favorite
```

### Update Personal Note

```
PUT /api/contacts/:id/note
```

Request Body

```json
{
  "personal_note": "Best client from Dhaka"
}
```

### Contact Statistics

```
GET /api/contacts/stats
```

Example Response

```json
{
  "total_contacts": 10,
  "favorite_contacts": 4,
  "contacts_with_notes": 3
}
```

---

# Implementation Approach

- Built a RESTful API using Express.js.
- Used MongoDB Atlas with Mongoose for data storage.
- Added new fields:
  - `is_favorite`
  - `personal_note`

- Implemented search and favorite filtering using MongoDB query filters.
- Implemented statistics using efficient `countDocuments()` queries.
- Organized the project into controllers, models, routes, and configuration files for better maintainability.

---

# Assumptions

- MongoDB Atlas is used as the database.
- No authentication system is implemented.
- Statistics are calculated across all contacts in the database.
- Pagination is not implemented because this simplified Node.js version does not include Monica's existing pagination infrastructure.

---

# Limitations / Trade-offs

- Authentication and multi-user support are not included.
- Pagination and sorting are simplified compared to the original Monica application.
- This project focuses only on the required backend APIs.

---

# Project Structure

```
config/
controllers/
models/
routes/
tests/
server.js
package.json
README.md
```

---

---

# Author

**MD Imam Hossain**

Backend Internship Assignment

Envobyte Ltd.
