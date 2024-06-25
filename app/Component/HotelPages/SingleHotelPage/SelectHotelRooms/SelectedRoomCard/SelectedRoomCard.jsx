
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
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "@/Context/AuthProvider";
import { useRouter, useSearchParams } from "next/navigation";
import RoomFacilityModalBox from "./RoomFacilityModalBox/RoomFacilityModalBox";
import RefundPolicy from "./RefundPolicy/RefundPolicy";
import NewRefundPolicy from "./RefundPolicy/NewRefundPolicy";

const SelectedRoomCard = ({ room, hiddenRoom, setHiddenRoom}) => {
    // const [hiddenRoom, setHiddenRoom] = useState(false)
    const router = useRouter()
    const searchParams = useSearchParams()
    const { selectedRoom, setSelectedRoom } = useContext(AuthContext)
    const total_rooms = searchParams.get('total_rooms');
    const total_guest = searchParams.get('total_guest');
    const selectStartDate = searchParams.get('checkin');
    const generateStartDate = new Date();
    const defaultCheckIn = generateStartDate?.toLocaleDateString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    });
    const [startDate, setStartDate] = useState(selectStartDate ? selectStartDate : defaultCheckIn)
    const [openFacility, setOpenFacility] = useState(room)
    const [newRoomPrices, setNewRoomPrices] = useState(null)
    const [openPolicy, setOpenPolicy] = useState(room?.policy)
    // console.log("select:",startDate)
    // console.log("default:", defaultCheckIn)
    // console.log(startDate)
    const cencelModal = () => {
        setOpenFacility(null)
    };
    const cencelModalPolicy = () => {
        setOpenPolicy(null)
    };
    // console.log(startDate)


    const { bed_type, room_view_title, available, smoking, title, food_package, adult, availability, size, roomPrice, basePrice, discValue, images } = room;
    const aminities = [
        {
            title: `${size} sq. ft.`,
            icon: f1
        },
        {
            title: `${room_view_title}`,
            icon: f8
        },
        {
            title: `${food_package}`,
            icon: f3
        },
        {
            title: `${bed_type}`,
            icon: f6
        },
        {
            title: `Sleeps ${adult}`,
            icon: f5
        },
        {
            title: `${smoking}`,
            icon: f7
        },
    ]
    // console.log(room)
    const handleOpenModal = (room) => {
        // console.log(room)
        setOpenFacility(room)
        document?.getElementById('facility_modal')?.showModal()
    }
    const handleOpenPolicyModal = (room) => {
        console.log(room?.policy)
        setOpenPolicy(room?.policy)
        document?.getElementById('refund_modal')?.showModal()
    }

    // Add 5 days to the initial date
    const initialDate = new Date(startDate);
    const newDate = new Date(initialDate.getTime() - 3 * 24 * 60 * 60 * 1000);

    // Format the date as "Month day" (e.g., "January 8")
    const options = { month: 'long', day: 'numeric' };
    const refundDate = newDate.toLocaleDateString('en-US', options);

    // ===============================================
    //       This code for new price show 
    // ===============================================
    const parts = startDate?.split('/');
    const formattedDate = `${parts[1]}/${parts[0]}/${parts[2]}`;
    useEffect(() => {
        const availableRoom = availability?.find(item => item.availableDate === formattedDate);
        //    console.log(availableRoom)
        if (availableRoom) {
            setNewRoomPrices(availableRoom);
        } else {
            setNewRoomPrices(null)
        }
    }, [formattedDate, availability]);

    // const handleSelectRoom = () => {
    //     setSelectedRoom((prevSelectedRooms) => [...prevSelectedRooms, room]);
    // };
    const handleSelectRoom = () => {
        const oldPrices = {
            basePrice,
            price: roomPrice,
            available
        }
        const roomWithNewPrice = { ...room, newRoomPrices: newRoomPrices ? newRoomPrices : oldPrices };
        setSelectedRoom(prevSelectedRooms => [...prevSelectedRooms, roomWithNewPrice]);
    };
    const handleSelectRoomWithoutInfo = () => {
      window.alert("Please 1'st modify your room info and search room.")
    };
//============= Room hidden and show depend on search ============== //
useEffect(() => {
    if(available == 0 || available < total_rooms){
        setHiddenRoom(true)
    }else if(adult < total_guest){
        setHiddenRoom(true)
    }else{
        setHiddenRoom(false)
    }
},[adult, available, total_rooms, total_guest])
    // console.log(total_guest, "total_guest")
    // console.log("roomHidden:", hiddenRoom)
    return (
        <div className={`bg-white  shadow-md w-full rounded ${available == 0 || available < total_rooms ? "hidden" : "block"} ${adult < total_guest ? "hidden" : "block"}`}>
            <div className="h-44 md:h-40 lg:min-h-52 ">
                {
                    images[0]?.imageUrl ?
                        <Image
                            src={images[0]?.imageUrl}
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
                <h3 className="md:text-xl">{title}</h3>
                <div className="room_aminities grid grid-cols-2 gap-2 md:gap-y-3 py-2 md:mt-2">
                    {
                        aminities.map((item, i) => {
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
                        {/* <span className="text-gray-500"> ( before {refundDate})</span> */}
                    </p>
                    {/* <NewRefundPolicy policy={policy}></NewRefundPolicy> */}
                    <button onClick={() => handleOpenPolicyModal(room)} className="flex items-center gap-1 text-primary font-semibold text-xs cursor-pointer uppercase my-2"><span>see More</span><span><IoIosArrowForward /></span></button>
                    {
                        openPolicy &&
                        <NewRefundPolicy
                            policy={openPolicy}
                            closeModal={cencelModalPolicy}
                        // data={openPolicy}
                        ></NewRefundPolicy>
                    }
                </div>
                <div className="border-t-2 mt-2 pt-1">
                    <span className="bg-green-600 text-white font-bold text-xs rounded-sm p-[2px] my-4 px-3">{newRoomPrices?.discValues ? newRoomPrices?.discValues.toFixed(0) : discValue.toFixed(0)}% OFF </span>
                    <p className='text-sm text-[#A6ABB4] mt-3 my-1'>Starts from </p>
                    <p className="text-[#204F5E] text-sm font-bold"> <del> BDT {newRoomPrices?.basePrices ? newRoomPrices?.basePrices : basePrice}</del><span className='text-sm font-normal text-gray-400 '>/per night</span></p>
                    <p className="text-[#204F5E] text-sm font-bold mt-2"> BDT {newRoomPrices?.price ? newRoomPrices?.price : roomPrice}<span className='text-sm font-normal text-gray-400 '>/per night</span></p>
                   <div className="flex items-center justify-between my-2">
                   <p className='text-[10px] text-[#5A8695]'>(Price includes TAX & Services)</p>
                   <p className="text-end text-red-500 text-xs font-semibold">Only {newRoomPrices?.available ? newRoomPrices?.available : available} Room Left</p>
                   </div>
                    <div className="bottom flex justify-between items-center  pt-2 text-[#204F5E] text-xl  font-semibold">
                        {/* {
                            selectStartDate
                                ?
                                <button disabled={total_rooms == selectedRoom.length} onClick={handleSelectRoom} id="select_room_btn" type="button" className='btn h-9  bg-black text-white rounded-none uppercase text-xs hover:bg-secondary transition btn-sm w-full'>Select Room</button>
                                :
                                <button  onClick={handleSelectRoomWithoutInfo} id="select_room_btn" type="button" className='btn h-9  bg-black text-white rounded-none uppercase text-xs hover:bg-secondary transition btn-sm w-full'>Select Room</button>
                        } */}
                         <button disabled={total_rooms == selectedRoom.length} onClick={handleSelectRoom} id="select_room_btn" type="button" className='btn h-9  bg-black text-white rounded-none uppercase text-xs hover:bg-secondary transition btn-sm w-full'>Select Room</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SelectedRoomCard