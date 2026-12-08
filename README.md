# MyBackendAPI

A generic REST API built with **Node.js**, **TypeScript**, **Express**, and **PostgreSQL** (via Sequelize ORM).

Built to practise and demonstrate backend engineering patterns including middleware order, error handling, JWT authentication, dependency injection, and the repository/service pattern.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Language | TypeScript (strict mode) |
| Framework | Express |
| Database | PostgreSQL |
| ORM | Sequelize |
| Authentication | JWT (jsonwebtoken) |
| Security | Helmet, CORS |

---

## Project Structure

```
src/
├── errors/
│   └── AppErrors.ts          # Custom error classes
├── middleware/
│   ├── asyncHandler.ts       # Wraps async routes
│   ├── authenticate.ts       # JWT authentication
│   ├── errorHandler.ts       # Central error handler
│   └── logger.ts             # Request logger
├── models/
│   └── User.ts               # Sequelize User model
├── repositories/
│   └── userRepository.ts     # Database access layer
├── services/
│   └── userService.ts        # Business logic layer
├── routes/
│   └── userRoutes.ts         # HTTP route handlers
├── database.ts               # Sequelize connection
└── index.ts                  # App entry point
```

---

## Getting Started

### Prerequisites
- Node.js v18+
- PostgreSQL

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/MyBackendAPI.git
cd MyBackendAPI
npm install
```

### Environment Variables

Create a `.env` file in the root:

```
PORT=3000
JWT_SECRET=your-secret-key
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/backendapi
```

### Run

```bash
npm run dev
```

---

## API Endpoints

All endpoints require a Bearer JWT token in the Authorization header.

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/users | Get all users |
| GET | /api/users/:id | Get user by ID |
| POST | /api/users | Create a new user |
| DELETE | /api/users/:id | Delete a user |

### Example Request

```bash
# Get all users
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3000/api/users
```

---

## Key Patterns Demonstrated

- **Middleware order** — helmet → cors → express.json → logger → routes → errorHandler
- **Custom error classes** — AppError, NotFoundError, ValidationError, UnauthorisedError
- **asyncHandler** — eliminates try/catch on every route
- **Central error handler** — 4-parameter Express error middleware
- **Repository pattern** — separates database access from business logic
- **Dependency injection** — service receives repository via constructor
- **JWT authentication** — protected routes with Bearer token