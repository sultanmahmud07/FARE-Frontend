
import getHotelForSitemap from "../lib/getHotelsForSitemap"


export default async function page (){
  const hotels = await getHotelForSitemap();
  // console.log("Hotels Data:", hotels)
  return (
    <div className="h-60 flex items-center justify-center">Hotel</div>
  )
}
