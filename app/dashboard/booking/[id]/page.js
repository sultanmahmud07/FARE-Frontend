import BookingDetails from "@/app/Component/HotelPages/DashBoard/Booking/BookingDetails/BookingDetails"


export default async function page (props){
    // console.log("Query:", props.params)
    return (
        <div className="pt-5">
           <BookingDetails bookingId={props?.params?.id}></BookingDetails>
        </div>
    )
}