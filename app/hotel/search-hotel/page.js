import SearchHotels from "@/Pages/HotelPages/SearchHotels/SearchHotels"
import CheckAvailibilityBox from "@/Pages/Shared/CheckAvailibilityBox/CheckAvailibilityBox"
import getSearchHotels from "@/lib/getSearchHotels"


export default async function page ({searchParams}) {
  const searchHotels = await getSearchHotels(searchParams)
  // console.log("hotel search from page:",searchHotels)
  return (
    <div className="pt-14">
     <SearchHotels searchHotels={searchHotels}></SearchHotels>
    </div>
  )
}
