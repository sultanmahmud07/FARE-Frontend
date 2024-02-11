import SearchHotels from "@/app/Component/HotelPages/SearchHotels/SearchHotels"
import CheckAvailibilityBox from "@/app/Component/Shared/CheckAvailibilityBox/CheckAvailibilityBox"
import getSearchHotels from "@/app/lib/getSearchHotels"


export default async function page ({searchParams}) {
  const searchHotels = await getSearchHotels(searchParams)
  // console.log("hotel search from page:",searchHotels)
  return (
    <div className="pt-14">
     <SearchHotels searchHotels={searchHotels}></SearchHotels>
    </div>
  )
}
