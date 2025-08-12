// api/index.js
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { apiRouter } from '../routes/apiRoutes.js';

const app = express();
const PORT = process.env.PORT || 8000;

// ES Module equivalent for __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// --- MIDDLEWARE ---
// Enable Cross-Origin Resource Sharing for all routes
app.use(cors());
// Parse JSON bodies (for potential future POST requests)
app.use(express.json());
// Serve static files (HTML, CSS, JS) from the 'public' directory
app.use(express.static(path.join(__dirname, '../public')));

// --- API ROUTES ---
// Mount the API router at the /api path
app.use('/api', apiRouter);

// --- 404 HANDLER for API routes ---
// If a request starts with /api but doesn't match any route, send a 404
app.use('/api/*', (req, res) => {
  res.status(404).json({ message: 'API endpoint not found.' });
});

// --- FRONTEND FALLBACK ---
// For any other GET request, send the index.html file.
// This is important for single-page applications with client-side routing.
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public', 'index.html'));
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

// Export the app for Vercel
export default app;