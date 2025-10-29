# Quick Setup Guide

## Prerequisites

Before starting, ensure you have:
- Node.js (v16 or higher) installed
- MySQL database server running
- npm or yarn package manager

## Step-by-Step Setup

### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 2: Configure Database

1. Create a MySQL database named `fav_movies_db` (or use your preferred name)
2. Update the `.env` file in the backend folder with your MySQL credentials:

```env
DATABASE_URL="mysql://username:password@localhost:3306/fav_movies_db"
PORT=5000
```

Replace:
- `username` with your MySQL username (default: root)
- `password` with your MySQL password
- `localhost:3306` with your MySQL host and port if different

### Step 3: Setup Database Schema

```bash
# Generate Prisma client
npm run prisma:generate

# Run migrations to create tables
npm run prisma:migrate

# (Optional) Open database GUI
npm run prisma:studio
```

### Step 4: Start Backend Server

```bash
npm run dev
```

The backend API will be running on `http://localhost:5000`

### Step 5: Install Frontend Dependencies

Open a new terminal and navigate to the frontend:

```bash
cd ../fav-movies-tv
npm install
```

### Step 6: Start Frontend Development Server

```bash
npm run dev
```

The frontend will be running on `http://localhost:5173`

## Verification

1. Open your browser and go to `http://localhost:5173`
2. You should see the "My Favourite Movies & TV Shows" interface
3. Try adding a new entry by clicking "Add New Entry"

## Troubleshooting

### Backend Issues

**Error: Can't reach database**
- Check if MySQL is running
- Verify DATABASE_URL in `.env` is correct
- Ensure the database exists

**Error: Prisma Client not generated**
```bash
npm run prisma:generate
```

### Frontend Issues

**Cannot connect to backend**
- Ensure backend is running on port 5000
- Check if CORS is enabled (it should be)
- Verify the API_BASE_URL in `src/services/api.js`

**TailwindCSS not working**
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
```

## Default Database Configuration

If you're using default MySQL installation:
- Host: `localhost`
- Port: `3306`
- Username: `root`
- Password: (your MySQL root password)

## Next Steps

Once everything is running:
1. Start adding your favorite movies and TV shows
2. Explore the infinite scroll feature
3. Try editing and deleting entries

## Useful Commands

### Backend
- `npm run dev` - Start development server
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open database GUI

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

