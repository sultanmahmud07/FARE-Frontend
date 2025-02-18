import { BASEURL } from '@/Constant';

// Function to fetch hotels from your API
async function getHotels(start, end) {
  const result = await fetch(`${BASEURL}/user/all-hotels?start=${start}&end=${end}`);

  if (!result.ok) {
    throw new Error("There was an error fetching hotels for the sitemap");
  }
  return result.json();
}

// Generate multiple sitemaps by returning an array of objects with unique IDs
export async function generateSitemaps() {
  // Fetch the total number of hotels (you need to implement this logic)
  const totalHotels = 100000; // Example: Assume there are 100,000 hotels
  const sitemapCount = Math.ceil(totalHotels / 50000); // Google's limit is 50,000 URLs per sitemap

  // Return an array of sitemap IDs
  return Array.from({ length: sitemapCount }, (_, index) => ({ id: index }));
}

// Generate individual sitemaps based on the provided ID
export default async function sitemap({ id }) {
  // Calculate the range of hotels to fetch for this sitemap
  const start = id * 50000;
  const end = start + 50000;

  // Fetch hotels for this specific range
  const hotels = await getHotels(start, end);

  // Return the sitemap entries for the fetched hotels
  return hotels?.map((hotel) => ({
    url: `https://www.fare.com.bd/hotel/${hotel.slag}`,
    lastModified: hotel?.createdAt,
  }));
}