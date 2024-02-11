// import getBookingApi from "@/lib/getBookingApi";
import AllBooking from "@/app/Component/HotelPages/DashBoard/Booking/AllBooking";
import getBookingApi from "@/utils/getBookingApi";


export default async function page (){
    const AllBookingData = await getBookingApi()
    return (
        <div>
            <AllBooking AllBookingData={AllBookingData}></AllBooking>
        </div>
    )
}