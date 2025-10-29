# 🚀 Quick Start Guide

Get your Favourite Movies & TV Shows app running in 5 minutes!

## Prerequisites
- Node.js installed
- MySQL database running

## Installation Steps

### 1️⃣ Setup Backend

```bash
cd backend
npm install
```

Update `.env` with your MySQL credentials:
```env
DATABASE_URL="mysql://root:YOUR_PASSWORD@localhost:3306/fav_movies_db"
PORT=5000
```

Run database migrations:
```bash
npm run prisma:generate
npm run prisma:migrate
```

Start backend server:
```bash
npm run dev
```
✅ Backend running on http://localhost:5000

### 2️⃣ Setup Frontend

Open a new terminal:
```bash
cd fav-movies-tv
npm install
npm run dev
```
✅ Frontend running on http://localhost:5173

### 3️⃣ Start Using!

1. Open browser to http://localhost:5173
2. Click "Add New Entry"
3. Fill in the form
4. Start managing your favorite movies and TV shows!

## Troubleshooting

### MySQL Connection Issues
- Make sure MySQL is running
- Check your username/password in `.env`
- Verify database name is correct

### Port Already in Use
- Backend: Change PORT in `.env`
- Frontend: Vite will ask to use a different port

### Module Not Found Errors
- Delete `node_modules` folders
- Run `npm install` again

## Need Help?

📖 See `SETUP_GUIDE.md` for detailed instructions
📋 See `IMPLEMENTATION_SUMMARY.md` for feature details

