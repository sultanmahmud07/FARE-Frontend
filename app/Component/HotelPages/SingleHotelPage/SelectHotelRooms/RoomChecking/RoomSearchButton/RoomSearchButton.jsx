import React, { useContext, useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { AuthContext } from '@/Context/AuthProvider'

const RoomSearchButton = ({slag, setDateErrorMsg, dateErrorMsg, myLocation, roomData, setMyLocation, totalRooms, totalGuest, adult, child, start, end, setEnd }) => {
  const { selectedRoom, setSelectedRoom } = useContext(AuthContext)
  const router = useRouter()
  const searchParams = useSearchParams()
  // Access the query parameters
  const checkIn = searchParams.get('checkin');
  const checkOut = searchParams.get('checkout');
  const location = searchParams.get('location');


  const handleHotelSearch = async () => {
    if(!end){
      // console.log(" Nai")
      setDateErrorMsg("Please select checkout date")
      return;
    }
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
    // Construct the rooms and child ages parameters
    const rooms = roomData.map(room => `${room.adult},${room.child.map(child => child.age).join(',')}`).join(',');
    const childAges = roomData.map(room => room.child.map(child => child.age).join(',')).join(',');

    // Construct the query parameters
    // http://localhost:3000/hotel/AsiaPacificHotel?checkin=02/02/2024&checkout=02/08/2024&search=&rooms=1,1,1&child_ages=1,1&total_rooms=1&adult=1&child=2&total_guest=3
    const queryParams = `checkin=${checkIn}&checkout=${checkOut}&search=&location=${myLocation?.name}&rooms=${rooms}&child_ages=${childAges}&total_rooms=${totalRooms}&adult=${adult}&child=${child}&total_guest=${totalGuest}`;
    // Construct the final URL
    const url = `/hotel/${slag}?${queryParams}`;
    setSelectedRoom([])
    // // Push the route with the constructed URL
    router.replace(url);
    setDateErrorMsg("")
    // const searchParams = {
    //   checkin: checkIn,
    //   checkout: checkOut,
    //   search: '',
    //   location: myLocation?.name,
    //   rooms: rooms,
    //   child_ages: childAges,
    //   total_rooms: totalRooms,
    //   adult: adult,
    //   child: child,
    //   total_guest: totalGuest,
    //   sort: 'POPULARITY'
    // }
    // const searchHotels = await getSearchHotels(searchParams)
    // console.log("URL:", searchParams)
    // console.log(":", searchParams)
  }


  return (
    <div className='w-full h-full'>
      <button  onClick={handleHotelSearch} className='btn btn-secondary  w-full h-full text-white font-semibold uppercase'>Search Room
      </button>
    </div>
  )
}

export default RoomSearchButton