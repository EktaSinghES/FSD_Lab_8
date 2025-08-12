// routes/apiRoutes.js
import express from 'express';
import { getResources } from '../controllers/resourceController.js';

// Create a router instance
export const apiRouter = express.Router();

// Define the route for GET /
// When a request hits /api, this handler will be triggered.
apiRouter.get('/', getResources);