# Backend - Favourite Movies & TV Shows API

This is the backend API for the Favourite Movies and TV Shows application.

## Tech Stack

- **Node.js** with Express
- **MySQL** database
- **Prisma** ORM
- **Zod** for schema validation

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Database

1. Create a MySQL database named `fav_movies_db` (or update the DATABASE_URL in `.env`)
2. Update the `.env` file with your MySQL credentials:
   ```
   DATABASE_URL="mysql://username:password@localhost:3306/fav_movies_db"
   PORT=5000
   ```

### 3. Run Prisma Migrations

```bash
npm run prisma:generate
npm run prisma:migrate
```

This will create the database schema and generate the Prisma client.

### 4. Start the Server

```bash
npm run dev
```

The server will run on `http://localhost:5000`

## API Endpoints

### GET /api/entries
Get all entries with pagination
- Query parameters: `page` (default: 1), `limit` (default: 10)
- Returns: `{ entries: [...], pagination: {...} }`

### GET /api/entries/:id
Get a specific entry by ID

### POST /api/entries
Create a new entry
- Body: `{ title, type, director, budget, location, duration, year }`

### PUT /api/entries/:id
Update an existing entry
- Body: `{ title?, type?, director?, budget?, location?, duration?, year? }`

### DELETE /api/entries/:id
Delete an entry

## Database Schema

The `Entry` model includes:
- `id`: Auto-incrementing integer
- `title`: String (required)
- `type`: Enum ('Movie' or 'TV Show')
- `director`: String (required)
- `budget`: Decimal (required)
- `location`: String (required)
- `duration`: Integer in minutes (required)
- `year`: Integer (required, valid range: 1900 to current year + 5)
- `createdAt`: DateTime
- `updatedAt`: DateTime

## Development Tools

- `npm run dev`: Start development server with auto-reload
- `npm run prisma:studio`: Open Prisma Studio (database GUI)
- `npm run prisma:migrate`: Create and run migrations

