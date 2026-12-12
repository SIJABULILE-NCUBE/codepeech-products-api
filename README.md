# Codepeech Products API

A RESTful API for managing products, built with **Node.js** and **Express** as part of the **Codepeech Full-Stack Developer Bootcamp** (Day 2: Web Fundamentals practical).

The API supports full CRUD operations, validates incoming data, and returns the correct HTTP status code for every outcome. Every endpoint was tested manually in Postman, and the results are documented below.

---

## Table of contents

- [Tech stack](#tech-stack)
- [Features](#features)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [API reference](#api-reference)
- [Validation rules](#validation-rules)
- [Status codes used](#status-codes-used)
- [Testing](#testing)
- [Postman test results](#postman-test-results)
- [Known limitations](#known-limitations)
- [Next steps](#next-steps)
- [Author](#author)

---

## Tech stack

| Tool | Purpose |
|---|---|
| Node.js | JavaScript runtime that runs the server |
| Express | Web framework for routing and handling requests |
| CORS | Allows a frontend on a different origin to call the API |
| Postman | Manual API testing |
| Git and GitHub | Version control |

---

## Features

- Full CRUD for products: create, read, update and delete
- RESTful, resource-based URLs (`/api/products`)
- Input validation with clear error messages
- Correct status codes for success, client errors and missing resources
- CORS enabled so a React frontend can consume the API
- JSON request and response bodies

---

## Project structure

```
codepeech-products-api/
├── screenshots/        Postman test evidence
├── .gitignore          Keeps node_modules out of Git
├── package.json        Project details and dependencies
├── package-lock.json   Exact dependency versions
├── README.md           Project documentation
└── server.js           The API: routes, validation and in-memory data
```

---

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org) (LTS version)
- [Postman](https://www.postman.com/downloads/) for testing (optional)

### Installation

```bash
git clone https://github.com/SIJABULILE-NCUBE/codepeech-products-api.git
cd codepeech-products-api
npm install
```

### Run the server

```bash
node server.js
```

The API runs on **http://localhost:3000**. You should see:

```
My Products API is running on http://localhost:3000
```

---

## API reference

Base URL: `http://localhost:3000/api`

### Summary

| Method | Endpoint | Description | Success code |
|---|---|---|---|
| GET | `/products` | Get all products | 200 OK |
| GET | `/products/:id` | Get one product by id | 200 OK |
| POST | `/products` | Create a new product | 201 Created |
| PUT | `/products/:id` | Update an existing product | 200 OK |
| DELETE | `/products/:id` | Delete a product | 204 No Content |

### GET /products

Returns all products.

**Response: 200 OK**
```json
[
  { "id": 1, "name": "School shoes", "price": 450 },
  { "id": 2, "name": "Lunch box", "price": 120 }
]
```

### GET /products/:id

Returns a single product.

**Response: 200 OK**
```json
{ "id": 1, "name": "School shoes", "price": 450 }
```

**Response: 404 Not Found** (product doesn't exist)
```json
{ "error": "Product not found" }
```

### POST /products

Creates a new product.

**Request body**
```json
{ "name": "Bag", "price": 300 }
```

**Response: 201 Created**
```json
{ "id": 3, "name": "Bag", "price": 300 }
```

**Response: 400 Bad Request** (invalid data)
```json
{ "error": "Name and a numeric price are required" }
```

### PUT /products/:id

Updates an existing product's name and price.

**Request body**
```json
{ "name": "New school shoes", "price": 500 }
```

**Response: 200 OK**
```json
{ "id": 1, "name": "New school shoes", "price": 500 }
```

**Errors:** `400` for invalid data, `404` if the product doesn't exist.

### DELETE /products/:id

Deletes a product.

**Response: 204 No Content** (empty body)

**Errors:** `404` if the product doesn't exist.

---

## Validation rules

Applied to **POST** and **PUT** requests:

| Field | Rule |
|---|---|
| `name` | Required, must not be empty |
| `price` | Required, must be a number (`500`, not `"500"`) |

If a rule fails, the API returns **400 Bad Request** and doesn't change any data.

---

## Status codes used

| Code | Meaning | When it's returned |
|---|---|---|
| 200 OK | Success | Product(s) returned or updated |
| 201 Created | New resource created | Product created |
| 204 No Content | Success, nothing to return | Product deleted |
| 400 Bad Request | Invalid input | Missing name or non-numeric price |
| 404 Not Found | Resource doesn't exist | No product with that id |

---

## Testing

Each endpoint was tested manually in Postman, covering both:

- **Happy paths:** valid requests that should succeed (200, 201, 204)
- **Negative cases:** requests that should fail safely (400, 404)

To test it yourself, run the server and send requests to `http://localhost:3000/api/products`. For POST and PUT, set the Postman body to **raw** and **JSON**.

---

## Postman test results

### 1. GET all products (200 OK)
![GET all products](screenshots/01-get-all-products-200.png)

### 2. GET a product that doesn't exist (404 Not Found)
![Product not found](screenshots/02-get-product-not-found-404.png)

### 3. POST create a product (201 Created)
![Create product](screenshots/03-create-product-201.png)

### 4. POST with invalid data (400 Bad Request)
![Invalid data](screenshots/04-create-product-bad-data-400.png)

### 5. PUT update a product (200 OK)
![Update product](screenshots/05-update-product-200.png)

### 6. DELETE a product (204 No Content)
![Delete product](screenshots/06-delete-product-204.png)

---

## Known limitations

- **In-memory storage:** products are stored in an array, so all changes are lost when the server restarts.
- **Single-file structure:** routes, validation and data access are all in `server.js`, which won't scale well as the API grows.
- **No automated tests yet:** testing is currently manual in Postman.
- **No authentication:** every endpoint is public.

---

## Next steps

- [ ] Refactor into **controller, service and repository** layers
- [ ] Replace in-memory storage with **PostgreSQL**
- [ ] Add **automated tests** for happy paths and negative cases
- [ ] Connect a **React frontend** with loading, empty and error states
- [ ] Add **authentication** and protect write endpoints

---

## Author

**Sijabulile Ncube**
Full-Stack Developer

- GitHub: [SIJABULILE-NCUBE](https://github.com/SIJABULILE-NCUBE)

