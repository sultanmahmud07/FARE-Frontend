import React, { useContext, useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import getSearchHotels from '@/app/lib/getSearchHotels'
import { AuthContext } from '@/Context/AuthProvider'

const SearchButton = ({ myLocation, roomData, setMyLocation, totalRooms, totalGuest, adult, child, start, end, setEnd, setDateMsg }) => {
  const { searchClicked, setSearchClicked } = useContext(AuthContext)
  // const [dataMsg, setDateMsg] = useState("");
  // const [totalRooms, setTotalRooms] = useState(1);
  // const [totalGuest, setTotalGuest] = useState(1);
  // const [adult, setAdult] = useState(1);
  // const [child, setChild] = useState(0);
  const router = useRouter()
  const searchParams = useSearchParams()

  // Access the query parameters
  const checkIn = searchParams.get('checkin');
  const checkOut = searchParams.get('checkout');
  const location = searchParams.get('location');


  const handleHotelSearch = async () => {
    setSearchClicked(true)
    // Format the date
    const checkIn = start?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    
  
    const checkOut = end?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });

    if(checkIn == checkOut){
      setDateMsg("Please increase end date at least 1 day")
      setSearchClicked(false)
      // console.log("Please incise end date at list 1 day")
      return;
    }
    // Construct the rooms and child ages parameters
    const rooms = roomData.map(room => `${room.adult},${room.child.map(child => child.age).join(',')}`).join(',');
    const childAges = roomData.map(room => room.child.map(child => child.age).join(',')).join(',');

    // Construct the query parameters
    const queryParams = `checkin=${checkIn}&checkout=${checkOut}&search=&location=${myLocation?.name}&rooms=${rooms}&child_ages=${childAges}&total_rooms=${totalRooms}&adult=${adult}&child=${child}&total_guest=${totalGuest}&sort=POPULARITY`;
    // Construct the final URL
    const url = `/hotel/search-hotel?${queryParams}`;

    // // Push the route with the constructed URL
    router.push(url);
    const searchParams = {
      checkin: checkIn,
      checkout: checkOut,
      search: '',
      location: myLocation?.name,
      rooms: rooms,
      child_ages: childAges,
      total_rooms: totalRooms,
      adult: adult,
      child: child,
      total_guest: totalGuest,
      sort: 'POPULARITY'
    }
    setDateMsg("")
    // const searchHotels = await getSearchHotels(searchParams)
    // console.log("URL:", searchParams)
    // console.log(":", searchParams)
  }

useEffect(() => {
  setSearchClicked(false)
},[searchParams])
  return (
    <div className='w-full h-full'>
      <button  onClick={handleHotelSearch} className='rounded-md  py-3 bg-secondary w-full h-full text-white text-xs font-semibold uppercase'>
        {searchClicked ? "Start Checking.." : "Check Availability"}
      </button>
    </div>
  )
}

export default SearchButton