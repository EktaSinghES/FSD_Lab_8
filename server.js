import http from 'node:http'
import { getDataFromDB } from './database/db.js'
import { sendJSONResponse } from './utils/sendJSONResponse.js'
import { getDataByQueryParams } from './utils/getDataByQueryParams.js'
const PORT = 8000
const server = http.createServer(async (req, res) => {
  
  const resources = await getDataFromDB()


  const urlObj = new URL(req.url, `http://${req.headers.host}`)
  const queryObj = Object.fromEntries(urlObj.searchParams)


  if (req.method === 'OPTIONS') {
    sendJSONResponse(res, 204, {}); 
    return;
  }


  if (urlObj.pathname === '/api' && req.method === 'GET') {

    let filteredData = getDataByQueryParams(resources, queryObj)
    console.log('Received query parameters:', queryObj)
    sendJSONResponse(res, 200, filteredData)
  }

  else {
    sendJSONResponse(res, 404, ({ error: 'not found', message: 'Requested route does not exist or method not supported.' }))
  }

})

server.listen(PORT, () => {
  console.log(`Server is running on : ${PORT}`)
  console.log('Available endpoint for Mental Health Resources:')
  console.log(`- http://localhost:${PORT}/api?type=Meditation&name=Mindfulness&requires_registration=true&language=English`)
  console.log('  (You can combine type, name, requires_registration, and language query parameters)')
})
