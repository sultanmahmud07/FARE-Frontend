import BookingDetails from "@/app/Component/HotelPages/DashBoard/Booking/BookingDetails/BookingDetails"


export default async function page (props){
    // console.log(props.params.id)
    return (
        <div className="pt-5">
           <BookingDetails bookingId={props?.params?.id}></BookingDetails>
        </div>
    )
}