
import SelectedRoomCard from "./SelectedRoomCard/SelectedRoomCard"
import SelectBoxWithContine from "./SelectBoxWithContine/SelectBoxWithContine"
import RoomChecking from "./RoomChecking/RoomChecking"

const SelectHotelRooms = ({slag, singleHotelRooms }) => {
    // console.log("hotelRoomsPage:", singleHotelRooms?.data)
 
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