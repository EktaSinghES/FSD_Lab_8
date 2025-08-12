
const API_BASE_URL = '/api'; 

document.getElementById("searchForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    const typeFilter = document.getElementById('typeFilter').value;
    const registrationFilter = document.getElementById('registrationFilter').value;
    const languageSearch = document.getElementById('languageSearch').value;

    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = '<p class="col-span-full text-center text-gray-500">Fetching resources...</p>';

    let queryParams = [];
    if (typeFilter) {
        queryParams.push(`type=${encodeURIComponent(typeFilter)}`);
    }
    if (registrationFilter !== '') {
        queryParams.push(`requires_registration=${encodeURIComponent(registrationFilter)}`);
    }
    if (languageSearch) {
        queryParams.push(`language=${encodeURIComponent(languageSearch)}`);
    }

    // This logic now works perfectly with the relative URL
    const queryString = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const apiUrl = `${API_BASE_URL}${queryString}`;

    try {
        const response = await fetch(apiUrl);

        if (response.status === 404) {
             const data = await response.json();
             displayResources(data.resources || []); // Handle not found from server
             return;
        }
        
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        displayResources(data.resources); // Assuming API returns { resources: [...] }
    } catch (error) {
        console.error('Error fetching resources:', error);
        resultsDiv.innerHTML = `
            <div class="col-span-full text-center p-6 bg-red-100 rounded-lg text-red-700 border border-red-300">
                <p class="font-bold mb-2">Failed to load resources.</p>
                <p>Please ensure the Express server is running and check the console for errors.</p>
                <p class="text-sm mt-2">Error: ${error.message}</p>
            </div>
        `;
    }
});

function displayResources(resourcesToDisplay) {
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = ''; 

    if (!resourcesToDisplay || resourcesToDisplay.length === 0) {
        resultsDiv.innerHTML = `
            <div class="col-span-full text-center p-6 bg-yellow-100 rounded-lg text-yellow-700 border border-yellow-300">
                <p class="font-bold">No resources found matching your criteria. 😢</p>
                <p class="text-sm mt-2">Try adjusting your filters or search terms.</p>
            </div>
        `;
        return;
    }

    resourcesToDisplay.forEach(resource => {
        const card = document.createElement('div');
        card.className = "bg-indigo-100 p-4 rounded border border-indigo-200";

        card.innerHTML = `
            <h2 class="text-xl font-semibold text-indigo-700">${resource.name}</h2>
            <p><strong>Type:</strong> ${resource.type}, <strong>Category:</strong> ${resource.category}</p>
            <p><strong>Registration Required:</strong> ${resource.requires_registration ? 'Yes' : 'No'}</p>
            <p class="mt-2 text-sm">${resource.description}</p>
            ${resource.duration_minutes > 0 ? `<p class="text-xs text-gray-500">Duration: ${resource.duration_minutes} mins</p>` : ''}
            <p class="text-xs text-gray-500">Languages: ${resource.languages_available && resource.languages_available.length > 0 ? resource.languages_available.join(', ') : 'N/A'}</p>
        `;

        resultsDiv.appendChild(card);
    });
}