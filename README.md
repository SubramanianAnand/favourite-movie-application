# Favourite Movies & TV Shows - Full Stack Application

A full-stack web application that allows users to manage their favorite movies and TV shows with CRUD operations and infinite scroll functionality.

## Project Structure

```
Favourite Movie Application/
├── backend/              # Node.js + Express + Prisma + MySQL
├── fav-movies-tv/       # React + Vite + TailwindCSS
└── README.md           # This file
```

## Tech Stack

### Backend
- Node.js with Express
- MySQL database
- Prisma ORM
- Zod for schema validation

### Frontend
- React 19 with Vite
- TailwindCSS
- Axios for API calls
- React Icons

## Features

✅ **CRUD Operations**
- Add new entries
- View all entries in a table
- Edit existing entries
- Delete entries with confirmation

✅ **Infinite Scroll**
- Load more entries as you scroll down
- Optimized pagination for performance

✅ **Form Validation**
- Client-side validation
- Server-side validation with Zod
- User-friendly error messages

✅ **Modern UI**
- Responsive design
- Clean and intuitive interface
- TailwindCSS styling

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MySQL database
- npm or yarn

### Setup Instructions

#### 1. Clone/Download the project

#### 2. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example if needed)
# Update with your MySQL credentials
DATABASE_URL="mysql://username:password@localhost:3306/fav_movies_db"
PORT=5000

# Run Prisma migrations
npm run prisma:generate
npm run prisma:migrate

# Start the backend server
npm run dev
```

The backend will run on `http://localhost:5000`

#### 3. Setup Frontend

```bash
cd ../fav-movies-tv

# Install dependencies
npm install

# Start the frontend server
npm run dev
```

The frontend will run on `http://localhost:5173`

## Usage

1. Open your browser and navigate to `http://localhost:5173`
2. Click "Add New Entry" to add a movie or TV show
3. Fill in the form with required details:
   - Title
   - Type (Movie/TV Show)
   - Director
   - Budget
   - Location
   - Duration (in minutes)
   - Year
4. Click "Create" to save
5. Scroll down to load more entries
6. Use edit/delete buttons to manage your entries

## API Endpoints

### GET /api/entries
Get all entries with pagination
- Query: `?page=1&limit=10`

### GET /api/entries/:id
Get a specific entry

### POST /api/entries
Create a new entry
- Body: `{ title, type, director, budget, location, duration, year }`

### PUT /api/entries/:id
Update an existing entry

### DELETE /api/entries/:id
Delete an entry

## Database Schema

### Entry Table
- `id`: Integer (Primary Key)
- `title`: String (255)
- `type`: Enum ('Movie', 'TV Show')
- `director`: String (255)
- `budget`: Decimal (15, 2)
- `location`: String (255)
- `duration`: Integer (minutes)
- `year`: Integer (1900 - current year + 5)
- `createdAt`: DateTime
- `updatedAt`: DateTime

## Development

### Backend Commands
- `npm run dev`: Start development server with nodemon
- `npm run prisma:studio`: Open database GUI
- `npm run prisma:migrate`: Run migrations

### Frontend Commands
- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build

## Project Status

✅ All core requirements implemented
- Full CRUD operations
- Infinite scroll
- Form validation
- Modern responsive UI
- Database integration

## Future Enhancements (Optional)

- User authentication (login/signup)
- Image upload for posters
- Search and filter functionality
- Advanced sorting options
- User profiles and collections

