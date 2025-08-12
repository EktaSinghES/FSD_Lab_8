export const getDataByQueryParams = (data, queryObj) => {
  let filteredData = [...data]; 

  const { type, name, category, min_duration, requires_registration, language } = queryObj;

  if (type) {
    const typeFilter = type.toLowerCase();
    filteredData = filteredData.filter(resource =>
      resource.type.toLowerCase().includes(typeFilter)
    );
  }

  if (name) {
    const nameFilter = name.toLowerCase();
    filteredData = filteredData.filter(resource =>
      resource.name.toLowerCase().includes(nameFilter)
    );
  }

  if (category) {
    const categoryFilter = category.toLowerCase();
    filteredData = filteredData.filter(resource =>
      resource.category.toLowerCase().includes(categoryFilter)
    );
  }

  if (min_duration) {
    const minDuration = parseInt(min_duration);
    if (!isNaN(minDuration)) {
      filteredData = filteredData.filter(resource =>
        resource.duration_minutes >= minDuration
      );
    }
  }


  if (requires_registration !== undefined && requires_registration !== null && requires_registration !== '') {
    const required = JSON.parse(requires_registration.toLowerCase());
    filteredData = filteredData.filter(resource =>
      resource.requires_registration === required
    );
  }


  if (language) {
    const searchLang = language.toLowerCase();
    filteredData = filteredData.filter(resource =>
      resource.languages_available &&
      resource.languages_available.some(lang => lang.toLowerCase().includes(searchLang))
    );
  }

  return filteredData;
};
