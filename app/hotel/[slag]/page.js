import SingleHotelPage from "@/Pages/HotelPages/SingleHotelPage/SingleHotelPage"
import getSingleHotel from "@/lib/getSingleHotel"
import getSingleHotelRooms from "@/lib/getSingleHotelRooms"



export default async function page  (props)  {
  const singleHotelData = await getSingleHotel(props.params.slag)
  const singleHotelRooms = await getSingleHotelRooms(singleHotelData.data._id)
  // console.log("hotel Rooms:",singleHotelData)
  return (
    <div className="pt-14">
    <SingleHotelPage
    slag={props.params.slag}
     singleHotelData={singleHotelData}
     singleHotelRooms={singleHotelRooms}
     ></SingleHotelPage>
    </div>
  )
}
