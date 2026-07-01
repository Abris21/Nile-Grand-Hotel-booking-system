// Central place for the backend API URL.
// In production (Vercel), set VITE_API_URL in the project's Environment Variables.
// Locally, it falls back to the Express server on port 5000.
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'
