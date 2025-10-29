# Frontend - Favourite Movies & TV Shows

This is the frontend React application for managing favorite movies and TV shows.

## Tech Stack

- **React** with Vite
- **TailwindCSS** for styling
- **React Icons** for icons
- **Axios** for API calls

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Development Server

```bash
npm run dev
```

The application will run on `http://localhost:5173`

## Features

- ✅ Add new movie/TV show entries
- ✅ View all entries in a beautiful table
- ✅ Edit existing entries
- ✅ Delete entries with confirmation
- ✅ Infinite scroll for loading more entries
- ✅ Responsive design
- ✅ Form validation
- ✅ Modern UI with TailwindCSS

## Project Structure

```
src/
├── components/
│   ├── DeleteConfirmModal.jsx    # Modal for delete confirmation
│   ├── EntryFormModal.jsx        # Modal for add/edit forms
│   └── EntryTable.jsx            # Table component with infinite scroll
├── services/
│   └── api.js                    # API service functions
├── App.jsx                       # Main app component
├── main.jsx                      # Entry point
└── index.css                     # Global styles
```

## Key Components

### EntryFormModal
Modal form for adding/editing entries with validation.

### EntryTable
Table displaying all entries with:
- Currency formatting for budget
- Duration formatting (hours and minutes)
- Edit and delete actions
- Infinite scroll

### DeleteConfirmModal
Confirmation modal before deleting an entry.

## API Integration

The frontend connects to the backend API running on `http://localhost:5000` (configured via Vite proxy).
