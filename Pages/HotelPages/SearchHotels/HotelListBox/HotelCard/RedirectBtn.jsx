"use client"

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

const RedirectBtn = ({slag}) => {
    const [bookClicked, setBookClicked] = useState(false)
    const router = useRouter()
    const searchParams = useSearchParams()

    // Access the query parameters
    const checkIn = searchParams.get('checkin');
    const checkOut = searchParams.get('checkout');
    const totalRooms = searchParams.get('total_rooms');
    const rooms = searchParams.get('rooms');
    const adult = searchParams.get('adult');
    const child = searchParams.get('child');
    const childAges = searchParams.get('child_ages');
    const totalGuest = searchParams.get('total_guest');
  


    const handleReditectHotel = () => {
        setBookClicked(true)
  // Construct the query parameters
  const queryParams = `checkin=${checkIn}&checkout=${checkOut}&search=&rooms=${rooms}&child_ages=${childAges}&total_rooms=${totalRooms}&adult=${adult}&child=${child}&total_guest=${totalGuest}`;
  // Construct the final URL
  const url = `/hotel/${slag}?${queryParams}`;

  // // Push the route with the constructed URL
  router.push(url);
    }
    return (
        <button disabled={bookClicked} onClick={handleReditectHotel} type="button" className='btn h-9 bg-black text-white rounded-none uppercase text-xs hover:bg-secondary transition btn-sm w-full'>
            {bookClicked ? "Loading.." : "Book now"}
        </button>
    )
}

export default RedirectBtn