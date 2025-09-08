import SearchHotels from "@/app/Component/HotelPages/SearchHotels/SearchHotels"
// import getSearchHotels from "@/app/lib/getSearchHotels"
import { Suspense } from "react"
import SearchLoader from "./loading"


export default async function page({ searchParams }) {
  // const searchHotels = await getSearchHotels(searchParams)
  // console.log("hotel search from page:",searchHotels)
  return (
    <div className="pt-14">
      <Suspense key={searchParams.checkin} fallback={<SearchLoader></SearchLoader>}>
        <SearchHotels
          searchParams={searchParams}
          // searchHotels={searchHotels}
        ></SearchHotels>
      </Suspense>
    </div>
  )
}
