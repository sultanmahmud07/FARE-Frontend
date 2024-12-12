"use client"
import Image from "next/image";
import defaultImage from "@@/assets/default-img/default-img.png"
import f1 from "@@/assets/single-hotel/room-img/aminities/1.png"
import f2 from "@@/assets/single-hotel/room-img/aminities/2.png"
import f3 from "@@/assets/single-hotel/room-img/aminities/3.png"
import f4 from "@@/assets/single-hotel/room-img/aminities/4.png"
import f5 from "@@/assets/single-hotel/room-img/aminities/5.png"
import f6 from "@@/assets/single-hotel/room-img/aminities/6.png"
import f7 from "@@/assets/single-hotel/room-img/aminities/7.png"
import f8 from "@@/assets/single-hotel/room-img/aminities/8.png"
import { IoIosArrowForward } from "react-icons/io";
import { useContext, useState } from "react";
import { AuthContext } from "@/Context/AuthProvider";
import { useSearchParams } from "next/navigation";
import RoomFacilityModalBox from "./RoomFacilityModalBox/RoomFacilityModalBox";
import RefundPolicy from "./RefundPolicy/RefundPolicy";
import NewRefundPolicy from "./RefundPolicy/NewRefundPolicy";

const SelectedRoomCard = ({ room }) => {
    const { selectedRoom, setSelectedRoom } = useContext(AuthContext)
    const [openFacility, setOpenFacility] = useState(room)
    const [openPolicy, setOpenPolicy] = useState(room?.policy)
    const searchParams = useSearchParams()
    const total_rooms = searchParams.get('total_rooms');

    const cencelModal = () => {
        setOpenFacility(null)
    };
    const cencelModalPolicy = () => {
        setOpenPolicy(null)
    };
    const handleOpenModal = (room) => {
        setOpenFacility(room)
        document?.getElementById('facility_modal')?.showModal()
    }
    const handleOpenPolicyModal = (room) => {
        console.log(room?.policy)
        setOpenPolicy(room?.policy)
        document?.getElementById('refund_modal')?.showModal()
    }
    const aminities = [
        {
            title: `${room?.size} sq. ft.`,
            icon: f1
        },
        {
            title: `${room?.room_view_title}`,
            icon: f8
        },
        {
            title: `${room?.food_package}`,
            icon: f3
        },
        {
            title: `${room?.bed_type}`,
            icon: f6
        },
        {
            title: `Sleeps ${room?.adult}`,
            icon: f5
        },
        {
            title: `${room?.smoking}`,
            icon: f7
        },
    ]

    //============= Select Room For Booking ============
    const handleSelectRoom = () => {
        setSelectedRoom(prevSelectedRooms => [...prevSelectedRooms, room]);
    };


    // console.log("RoomData:", room)
    return (
        <div className={`bg-white  shadow-md w-full rounded`}>
            <div className="h-44 md:h-40 lg:min-h-52 ">
                {
                    room?.images[0]?.imageUrl ?
                        <Image
                            src={room?.images[0]?.imageUrl}
                            alt="logo"
                            width={400}
                            height={400}
                            className="w-full h-full md:rounded-t-md"
                        />
                        :
                        <Image
                            src={defaultImage}
                            alt="logo"
                            width={400}
                            height={400}
                            className="w-full h-full md:rounded-t-md"
                        />

                }
            </div>

            <div className="p-3 md:p-4">
                <h3 className="md:text-xl">{room?.title}</h3>
                <div className="room_aminities grid grid-cols-2 gap-2 md:gap-y-3 py-2 md:mt-2">
                    {
                        aminities?.map((item, i) => {
                            return (
                                <div key={i} className="flex items-center gap-2 md:gap-3">
                                    <Image
                                        src={item.icon}
                                        alt="logo"
                                        width={100}
                                        height={100}
                                        className="w-3 md:w-4"
                                    />
                                    <span className="text-[11px] font-semibold">{item.title}</span>
                                </div>
                            )
                        })
                    }
                    <button onClick={() => handleOpenModal(room)} className="flex items-center gap-1 text-primary font-semibold text-xs pt-2 cursor-pointer"><span>SEE MORE</span><span><IoIosArrowForward /></span></button>
                    {
                        openFacility &&
                        <RoomFacilityModalBox
                            aminities={aminities}
                            room={openFacility}
                            closeModal={cencelModal}
                        // data={openFacility}
                        ></RoomFacilityModalBox>
                    }
                </div>
                <div className="policy my-2">
                    <p className="font-semibold text-black">Cancellation Policy</p>
                    <p className="text-xs font-semibold text-black my-2">REFUNDABLE
                    </p>
                    {/* <NewRefundPolicy policy={policy}></NewRefundPolicy> */}
                    <button onClick={() => handleOpenPolicyModal(room)} className="flex items-center gap-1 text-primary font-semibold text-xs cursor-pointer uppercase my-2"><span>see More</span><span><IoIosArrowForward /></span></button>
                    {
                        openPolicy &&
                        <NewRefundPolicy
                            policy={openPolicy}
                            closeModal={cencelModalPolicy}
                        ></NewRefundPolicy>
                    }
                </div>
                <div className="border-t-2 mt-2 pt-1">
                    <span className="bg-green-600 text-white font-bold text-xs rounded-sm p-[2px] my-4 px-3">{room?.discValue?.toFixed(0)}% OFF </span>
                    <p className='text-sm text-[#A6ABB4] mt-3 my-1'>Starts from </p>
                    <p className="text-[#204F5E] text-sm font-bold"> <del> BDT {room?.basePrice}</del><span className='text-sm font-normal text-gray-400 '>/per night</span></p>
                    <p className="text-[#204F5E] text-sm font-bold mt-2"> BDT {room?.roomPrice}<span className='text-sm font-normal text-gray-400 '>/per night</span></p>
                    <div className="flex items-center justify-between my-2">
                        <p className='text-[10px] text-[#5A8695]'>(Price includes TAX & Services)</p>
                        <p className="text-end text-red-500 text-xs font-semibold">Only {room?.available} Room Left</p>
                    </div>
                    <div className="bottom flex justify-between items-center  pt-2 text-[#204F5E] text-xl  font-semibold">
                        <button
                         disabled={total_rooms == selectedRoom.length}
                          onClick={handleSelectRoom} id="select_room_btn" type="button" className='btn h-9  bg-black text-white rounded-none uppercase text-xs hover:bg-secondary transition btn-sm w-full'>Select Room</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SelectedRoomCard