import SingleHotelPage from "@/app/Component/HotelPages/SingleHotelPage/SingleHotelPage"
import getHotelAccessibility from "@/app/lib/getHotelAccessibility"
import getHotelPolicy from "@/app/lib/getHotelPolicy"
import getImpotentInfo from "@/app/lib/getImpotentInfo"
import getSingleHotel from "@/app/lib/getSingleHotel"
import getSingleHotelRooms from "@/app/lib/getSingleHotelRooms"



export default async function page(props) {
  const singleHotelData = await getSingleHotel(props.params.slag)
  // console.log("hello",singleHotelData.data._id)
  const singleHotelRooms = await getSingleHotelRooms(singleHotelData.data._id)
  const hotelPolicy = await getHotelPolicy(singleHotelData.data._id)
  const hotelAccessibility = await getHotelAccessibility(singleHotelData.data._id)
  const impotentInfo = await getImpotentInfo(singleHotelData.data._id)
  // const hotelFaq = await getHotelFaq(singleHotelData.data._id)
  // console.log("hotel Rooms:",hotelFaq)
  return (
    <div className="pt-14">
      <SingleHotelPage
        slag={props.params.slag}
        singleHotelData={singleHotelData}
        singleHotelRooms={singleHotelRooms}
        hotelPolicy={hotelPolicy}
        hotelAccessibility={hotelAccessibility}
        impotentInfo={impotentInfo}
      ></SingleHotelPage>
    </div>
  )
}
