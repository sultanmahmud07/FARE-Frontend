import SearchHotels from "@/app/Component/HotelPages/SearchHotels/SearchHotels"
import getSearchHotels from "@/app/lib/getSearchHotels"


export default async function page ({searchParams}) {
  const searchHotels = await getSearchHotels(searchParams)
  // console.log("hotel search from page:",searchHotels)
  return (
    <div className="pt-14">
     <SearchHotels
      props={searchParams}
       searchHotels={searchHotels}
       ></SearchHotels>
    </div>
  )
}
