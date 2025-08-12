// controllers/resourceController.js
import { getDataFromDB } from '../database/db.js';
import { getDataByQueryParams } from '../utils/getDataByQueryParams.js';

export const getResources = async (req, res) => {
  try {
    // 1. Get all resources from our "database"
    const allResources = await getDataFromDB();

    // 2. Get query parameters from the request (Express makes this easy with req.query)
    const queryParams = req.query;
    console.log('Received query parameters:', queryParams);

    // 3. Filter the data using your existing utility function
    const filteredData = getDataByQueryParams(allResources, queryParams);

    // 4. Send a successful JSON response using Express's res.json()
    // We wrap the data in an object for consistency
    res.status(200).json({
      message: `${filteredData.length} resources found.`,
      resources: filteredData,
    });
  } catch (error) {
    // 5. Handle any potential server errors
    console.error('Server error:', error);
    res.status(500).json({ message: 'An internal server error occurred.' });
  }
};