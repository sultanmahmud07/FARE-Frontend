import SelectedRoomCard from "./SelectedRoomCard/SelectedRoomCard"
import SelectBoxWithContine from "./SelectBoxWithContine/SelectBoxWithContine"
import RoomChecking from "./RoomChecking/RoomChecking"
import { IoWarningOutline } from "react-icons/io5";

const SelectHotelRooms = ({ slag, singleHotelRooms }) => {

  return (
    <div id="hotel_room_section" className="grid grid-cols-1 gap-5 md:gap-16 md:grid-cols-6 mt-5 md:my-7 md:mb-20">
      <div className="left_details md:col-span-4">
        {
          singleHotelRooms?.data.length > 0 ?
            <div className="rooms grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-4">
              {
                singleHotelRooms?.data?.map((room, i) => {
                  return (
                    <SelectedRoomCard key={i} room={room}></SelectedRoomCard>
                  )
                })
              }
            </div>
            :
            <div className="flex flex-col gap-2 w-full items-center py-5 md:py-10">
             <span className="text-3xl md:text-5xl text-yellow-500"><IoWarningOutline /></span>
              <h5 className="text-center text-lg text-gray-400">Ops, Bad luck! No rooms available on your selected dates.</h5>
              <p className="text-yellow-500 text-xs text-center">(please change your given data and try again)</p>
            </div>
        }
      </div>
      <div className="right_side md:col-span-2 flex flex-col-reverse gap-5 md:flex-col">
        <RoomChecking slag={slag}></RoomChecking>
        <SelectBoxWithContine></SelectBoxWithContine>
      </div>
    </div>
  )
}

export default SelectHotelRooms