"use client"
import SelectedRoomCard from "./SelectedRoomCard/SelectedRoomCard"
import SelectBoxWithContine from "./SelectBoxWithContine/SelectBoxWithContine"
import RoomChecking from "./RoomChecking/RoomChecking"
import { useEffect, useState } from "react"
import { BASEURL } from "@/Constant"
import axios from "axios"

const SelectHotelRooms = ({slag, hotelId, singleHotelRooms }) => {
    const [hotelRooms, setHotelRooms] = useState([])
    console.log("hotelRoomsPage:", hotelId)
  // User profile data load here =======================
  const fetchHotelRooms = async () => {
    try {
      const response = await axios.get(`${BASEURL}/user/room/${hotelId}`
      );
    //   console.log(response)
      setHotelRooms(response?.data?.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

//   useEffect(() => {
//     fetchHotelRooms();
//   }, [hotelId]);
//   console.log(hotelRooms)
    return (
        <div id="hotel_room_section" className="grid grid-cols-1 gap-5 md:gap-16 md:grid-cols-6 mt-5 md:my-10 md:mb-20">
            <div className="left_details md:col-span-4">
                <div className="rooms grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-4">
                    {
                        singleHotelRooms?.data?.map((room, i) => {
                            return (
                                <SelectedRoomCard key={i} room={room}></SelectedRoomCard>
                            )
                        })
                    }
                </div>
            </div>
            <div className="right_side md:col-span-2 flex flex-col-reverse gap-5 md:flex-col">
                <RoomChecking slag={slag}></RoomChecking>
                <SelectBoxWithContine></SelectBoxWithContine>
            </div>
        </div>
    )
}

export default SelectHotelRooms