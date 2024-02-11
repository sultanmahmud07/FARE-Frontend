import img1 from "@@/assets/home-img/our-accomodation/1.png"
import img2 from "@@/assets/home-img/our-accomodation/2.png"
import img3 from "@@/assets/home-img/our-accomodation/3.png"
import img4 from "@@/assets/home-img/our-accomodation/4.png"
import f1 from "@@/assets/home-img/our-accomodation/facilities/1.png"
import f2 from "@@/assets/home-img/our-accomodation/facilities/2.png"
import f3 from "@@/assets/home-img/our-accomodation/facilities/3.png"
import f4 from "@@/assets/home-img/our-accomodation/facilities/4.png"
import f5 from "@@/assets/home-img/our-accomodation/facilities/5.png"
import f6 from "@@/assets/home-img/our-accomodation/facilities/6.png"
import { IoIosArrowDown } from "react-icons/io";
import { FaList } from "react-icons/fa6";
import { TfiLayoutGrid2 } from "react-icons/tfi";
import { FaStar } from "react-icons/fa6";
import Image from "next/image"
import { IoCloseCircleOutline } from "react-icons/io5";
import SelectedRoomCard from "./SelectedRoomCard/SelectedRoomCard"
import SelectBoxWithContine from "./SelectBoxWithContine/SelectBoxWithContine"
import RoomChecking from "./RoomChecking/RoomChecking"

const SelectHotelRooms = ({slag, singleHotelRooms }) => {
    // console.log("hotelRoomsPage:", singleHotelRooms?.data)
 
    return (
        <div id="hotel_room_section" className="grid grid-cols-1 md:gap-16 md:grid-cols-6 mt-5 md:my-10 md:mb-20">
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
            <div className="right_side md:col-span-2">
                <RoomChecking slag={slag}></RoomChecking>
                <SelectBoxWithContine></SelectBoxWithContine>
            </div>
        </div>
    )
}

export default SelectHotelRooms