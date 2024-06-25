"use client"
import { useContext, useEffect, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { IoCloseCircleOutline } from "react-icons/io5";
import { useRouter, useSearchParams } from 'next/navigation'
import { AuthContext } from "@/Context/AuthProvider";
import moment from "moment/moment";

const SelectBoxWithContine = () => {
    const { selectedRoom, setSelectedRoom, handleRemoveRoom, userData } = useContext(AuthContext)
    const [serviceOpen, setServiceOpen] = useState(false)
    const [totalPriceWithDay, setTotalPriceWithDay] = useState(null)
    const router = useRouter()
    const searchParams = useSearchParams()
    const checkIn = searchParams.get('checkin');
    const checkOut = searchParams.get('checkout');
    const adult = searchParams.get('adult');
    const child = searchParams.get('child');
    const rooms = searchParams.get('rooms');
    // Convert the date strings to Date objects
    const startDateString = checkIn;
    const endDateString = checkOut;
    const startDate = new Date(startDateString);
    const endDate = new Date(endDateString);
    const timeDifference = endDate - startDate;
    const daysDifference = Math.ceil(timeDifference / (1000 * 60 * 60 * 24));

    const handleExtranServiceOnOff = () => {
        setServiceOpen(!serviceOpen)
    }
    // console.log(userData)

    const totalPrice = selectedRoom?.reduce((acc, room) => {
        // console.log(room?.newRoomPrices?.price)
        // Parse the roomPrice to a number and add it to the accumulator
        return acc + parseFloat(room?.newRoomPrices?.price);
    }, 0); // Initial accumulator value is 0




    const handleGoToCheckOUtPage = () => {
        if (typeof window !== 'undefined' && window.localStorage) {
            localStorage.setItem('selected_rooms', JSON.stringify(selectedRoom));
        }
        // Default paramiter generate ........
        const defaultStart = new Date();

        const defaultEnd = moment()?.add(2, "days").toDate();
        // Format the date
        const defaultCheckIn = defaultStart?.toLocaleDateString('en-US', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
        });


        const defaultCheckOut = defaultEnd?.toLocaleDateString('en-US', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
        });
        const queryParams = `checkin=${checkIn ? checkIn : defaultCheckIn}&checkout=${checkOut ? checkOut : defaultCheckOut}&rooms=${selectedRoom?.length ? selectedRoom?.length : 1}&adult=${adult ? adult : 1}&child=${child ? child : 0}`;
        // const queryParams = `checkin=${checkIn}&checkout=${checkOut}&rooms=${selectedRoom?.length}&adult=${adult}&child=${child}`;
        router.push(`/hotel/hotel-chekout?${queryParams}`)
    }
    useEffect( () => {
        const day = daysDifference == 0 ? 1 : daysDifference;
        setTotalPriceWithDay(totalPrice * day)
        // console.log(day)
    },[totalPrice, daysDifference])
    // console.log("selected Rooms:", selectedRoom)
    return (
        <div className="selectd_room md:sticky md:top-[75px] md:left-0  w-full flex flex-col p-3  shadow-md bg-white rounded">

            {
                selectedRoom.length > 0 ?
                    <div className="llll">
                        <div className="flex flex-col gap-2">
                            {
                                selectedRoom?.map((room, i) => {
                                    return (
                                        <div key={i} className="room_card shadow rounded">
                                            <h5 className="flex justify-between items-center p-1 px-2  text-white font-semibold bg-[#000000d5]">Selected Room 0{i + 1} <span onClick={() => handleRemoveRoom(room)} className="cursor-pointer"><IoCloseCircleOutline /></span></h5>
                                            <div className="containt p-4">
                                                <h6 className="font-semibold mb-1">{room?.title}</h6>
                                                <p className="text-xs">{checkIn ? daysDifference == 0 ? 1 : daysDifference : 2} <span>{`Night${daysDifference > 1 ? "s" : ""}`}</span>
                                                    {/* (1 Adults , 1 Children) */}
                                                </p>
                                                <div className="extra_services ">
                                                    <h6 onClick={handleExtranServiceOnOff} className="cursor-pointer mt-2 text-xs flex items-center gap-2">Extra Services <span><IoIosArrowDown /></span></h6>
                                                    <div className={`flex flex-col gap-2 mt-2 ${serviceOpen ? "block" : "hidden"}`}>
                                                        {/* <div className="service text-xs flex items-center justify-between">
                                                            <label className="cursor-pointer p-0 justify-start gap-2 label">
                                                                <input type="checkbox" className="checkbox checkbox-xs checkbox-info" />
                                                                <span className=" text-xs text-[#6D7991]">Room Clean</span>
                                                            </label>
                                                            <span className=" text-xs text-[#6D7991]">৳12 / Night</span>
                                                        </div> */}
                                                        <span className="text-xs">No extra service available now</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })
                            }
                        </div>
                        <div className="pament_amount flex flex-col text-xs gap-2 my-4">
                            <p className=" flex items-center justify-between  text-[#242424]"><span>Accommodation Fee</span> <span className="w-1/3">BDT {totalPrice} x {checkIn ? daysDifference == 0 ? 1 : daysDifference : 2}</span></p>
                            <p className=" flex items-center justify-between  text-[#242424]"><span>Extra Service</span> <span className="w-1/3">BDT 0.00</span></p>
                            <p className='text-[10px] text-[#5A8695]'>(Price includes TAX & Services)</p>
                            <h5 className=" flex items-center justify-between font-bold border-t-2 py-2 text-[#242424]">
                                <span>Total Cost</span>
                                {
                                    checkIn ?
                                        <span className="w-1/3">BDT {totalPriceWithDay}</span>
                                        // <span className="w-1/3">BDT {totalPrice * daysDifference}</span>
                                        :
                                        <span className="w-1/3">BDT {totalPrice * 2}</span>


                                }
                            </h5>
                        </div>
                    </div>
                    :
                    <div className="bg-[#1da2ba22] rounded-md">
                        {/* <div className="p-3 bg-primary"></div> */}
                        <h3 className="text-center text-sm uppercase py-20">Please Select Rooms</h3>
                    </div>
            }
            <div className="ll">
                {/* {
                    checkIn ?
                    <button disabled={!selectedRoom.length > 0} onClick={handleGoToCheckOUtPage} type="button" className='btn h-9  bg-secondary mt-3 text-white rounded-none uppercase text-xs hover:bg-secondary transition btn-sm w-full'>CONTINUE</button>
                    :
                    <button disabled={!selectedRoom.length > 0}  type="button" className='btn h-9  bg-secondary mt-3 text-white rounded-none uppercase text-xs hover:bg-secondary transition btn-sm w-full'>Please modify search</button>

                } */}
                <button disabled={!selectedRoom.length > 0} onClick={handleGoToCheckOUtPage} type="button" className='btn h-9  bg-secondary mt-3 text-white rounded-none uppercase text-xs hover:bg-secondary transition btn-sm w-full'>CONTINUE</button>
            </div>
        </div>
    )
}

export default SelectBoxWithContine