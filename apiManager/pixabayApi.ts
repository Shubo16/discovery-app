// ./apiManager/pixabayApi.ts

// Change the function's return type implicitly to { url: string, description: string }
export const getRandomPixabayImage = async () => {
  try {
    const API_KEY = "47134432-526bba048ec025514e6d359f8";

    const response = await fetch(
      `https://pixabay.com/api/?key=${API_KEY}&image_type=photo&safesearch=true`
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (!data.hits || data.hits.length === 0) {
      throw new Error("No images found in the default feed.");
    }

    const randomIndex = Math.floor(Math.random() * data.hits.length);
    const selectedHit = data.hits[randomIndex]; // Grab the whole hit object

    // Return an object containing the necessary data
    return {
      url: selectedHit.largeImageURL,
      description: selectedHit.tags, // Use the tags field as the description
    };
  } catch (error) {
    console.log("Pixabay API error:", error);
    throw error;
  }
};

export const getCityImage = async (cityName:string) => {
  const API_KEY = "47134432-526bba048ec025514e6d359f8";

  const query = encodeURIComponent(cityName);

  const response = await fetch(
    `https://pixabay.com/api/?key=${API_KEY}&q=${query}&image_type=photo&safesearch=true`
  );

  console.log(response.url);

  if (!response.ok) {
    throw new Error(
      `Failed to fetch images for ${cityName}. Status: ${response.status}`
    );
  }

  const data = await response.json();
  return data.hits.slice(0, 5).map((hit:any) => ({
    url: hit.webformatURL,
    tags: hit.tags,
  }));
};
