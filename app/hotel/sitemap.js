import getHotelForSitemap from '../lib/getHotelsForSitemap'

export async function generateSitemaps() {
  // Fetch total number of hotels
  const totalHotels = await getHotelForSitemap()

  const numberOfSitemaps = Math.ceil(totalHotels[0].count / 50000)

  return Array.from({ length: numberOfSitemaps }, (_, index) => ({ id: index }))
}

export default async function sitemap({ id }) {
  // Fetch hotels in batches of 50,000
  const start = id * 50000
  const end = start + 50000

  const hotels = await getHotelForSitemap()
// console.log(hotels)
  return hotels.map((hotel) => ({
    url: `https://www.fare.com.bd/hotel/${hotel?.slag}`,
    lastModified: new Date(hotel?.createdAt).toISOString(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }))
}
