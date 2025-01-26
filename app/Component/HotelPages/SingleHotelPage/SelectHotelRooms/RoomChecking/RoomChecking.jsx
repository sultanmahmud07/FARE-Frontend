"use client"
import location from "@@/assets/home-img/check-box/location.png"
import date from "@@/assets/home-img/check-box/date.png"
import guests from "@@/assets/home-img/check-box/guests.png"
import Image from 'next/image'
import { useEffect, useState, useRef } from "react"
import axios from "axios";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import moment from "moment/moment";
import { useSearchParams } from "next/navigation"
import AuthProvider from "@/Context/AuthProvider"
import ManageGuests from "@/app/Component/Shared/CheckAvailibilityBox/ManageGuests/ManageGuests"
import RoomSearchButton from "./RoomSearchButton/RoomSearchButton"

const RoomChecking = ({ slag }) => {
    const searchParams = useSearchParams()
    //==========This state for date picker =============
    const datePickerRef = useRef(null);
    // Access the query parameters
    const checkIn = searchParams.get('checkin');
    const checkOut = searchParams.get('checkout');
    const [start, setStart] = useState(checkIn ? new Date(checkIn) : new Date());
    const [end, setEnd] = useState(
        checkOut ? moment(checkOut).toDate() : moment().add(2, "days").toDate()
    );
    const [isCalenderShown, setIsCalenderShown] = useState(false);
    const [dateErrorMsg, setDateErrorMsg] = useState("")
    // console.log(start)
    // console.log(end)
    //==========This state for Room managment =============
    const defaultRoomData = [
        {
            adult: 1,
            child: [
                // {
                //   name: 'child 1',
                //   age: 12,
                // },
                // {
                //   name: 'child 2',
                //   age: 10,
                // },
            ],
        },
    ];

    const [roomData, setRoomData] = useState(() => {
        if (typeof window !== 'undefined') {
            const roomDataFromLocalStorage = localStorage.getItem('room_data');
            return roomDataFromLocalStorage
                ? JSON.parse(roomDataFromLocalStorage)
                : defaultRoomData;
        }
        return defaultRoomData;
    });
    const [totalRooms, setTotalRooms] = useState(1);
    const [totalGuest, setTotalGuest] = useState(1);
    const [adult, setAdult] = useState(1);
    const [child, setChild] = useState(0);
    const [isOpenBox, setIsOpenBox] = useState(false);



    // ================================================================
    //<<<<<<<<<<<<<<  This code for only date picker    >>>>>>>>>>>>>
    // ================================================================
    const handleClickOutside = (event) => {
        if (
            datePickerRef.current &&
            !datePickerRef.current.contains(event.target)
        ) {
            setIsCalenderShown(false);
        }
    };

    useEffect(() => {
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const onChange = (dates) => {
        const [startDate, endDate] = dates;
        setStart(startDate);
        setEnd(endDate);
        if (endDate != null) setIsCalenderShown(false);
    };

    const handleCalenderDisplay = () => {
        setIsCalenderShown(!isCalenderShown);
    };
    useEffect(() => {
        localStorage.setItem("start_date", start)
        localStorage.setItem("end_date", end)
    }, [start, end]);


    // ================================================================
    //<<<<<<<<<<<<  This code for Manage Guast and Room   >>>>>>>>>>>>>
    // ================================================================
    const handleCloseBox = () => {
        setIsOpenBox(false);
        // localStorage.setItem("roomsData", JSON.stringify(formattedRooms));
    };

 // Check localStorage for `room_data` and initialize if not present
 useEffect(() => {
    if (typeof window !== "undefined" && window.localStorage) {
        const storedRoomData = localStorage.getItem("room_data");

        if (!storedRoomData) {
            // Set default room data if not present
            localStorage.setItem("room_data", JSON.stringify(defaultRoomData));
            setRoomData(defaultRoomData);
        }
    }
}, []);
    // Check if localStorage is available
    useEffect(() => {
        if (typeof window !== 'undefined' && window.localStorage) {
            // Retrieve roomData from localStorage on component mount
            const storedRoomData = localStorage.getItem('room_data');
            const roomData = JSON.parse(storedRoomData)
            const selectedLocationFromLocalStorage = localStorage.getItem('location');
            const locationData = JSON.parse(selectedLocationFromLocalStorage)


            if (roomData) {
                setTotalRooms(roomData?.length)
                // Calculate the total number of adults and children
                const adultsCount = roomData.reduce((total, room) => total + room.adult, 0);
                const childrenCount = roomData.reduce(
                    (total, room) => total + room.child.length,
                    0
                );

                // Update the totalAdults and totalChildren states
                setAdult(adultsCount);
                setChild(childrenCount);
                setTotalGuest(adult + child)

            }
        }

    }, [roomData, adult, child])

    return (
        <div className="check_available_box p-3 py-2 md:pt-8 shadow rounded bg-white relative">
            <h3 className="text-black font-semibold flex items-center justify-between text-xl ">
                <span className="uppercase">Reserve:</span>
                {/* <span className="text-sm text-gray-600">From BDT 4500 /night</span> */}
            </h3>
            <div className="main_box flex flex-col gap-2 my-3">
                <div onClick={handleCalenderDisplay} className="check_in cursor-pointer border border-primary text-sm p-2 flex justify-between items-center font-semibold">
                    <span>Check In</span>
                    <span className="" >{moment(start).format("D/M/YYYY")}</span>
                </div>
                <div onClick={handleCalenderDisplay} className="check_in cursor-pointer border border-primary text-sm p-2 flex justify-between items-center font-semibold">
                    <span>Check Out</span>
                    <span className=""> {end != null ? moment(end).format("D/M/YYYY") : "Select End Date"}</span>
                </div>
                <div className="guest_box flex flex-col gap-2 relative">
                    <div onClick={() => setIsOpenBox(true)} className="check_in cursor-pointer border border-primary text-sm p-2 flex justify-between items-center font-semibold">
                        <span>Rooms</span>
                        <span>{totalRooms}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 relative">
                        <div onClick={() => setIsOpenBox(true)} className="check_in cursor-pointer border border-primary text-sm p-2 flex justify-between items-center font-semibold">
                            <span>Adults</span>
                            <span>{adult}</span>
                        </div>
                        <div onClick={() => setIsOpenBox(true)} className="check_in cursor-pointer border border-primary text-sm p-2 flex justify-between items-center font-semibold">
                            <span>Children</span>
                            <span>{child}</span>
                        </div>
                        <span className="text-red-500 text-xs">{dateErrorMsg}</span>
                        {/* This is calander show div  */}
                        {
                            isOpenBox &&
                            <ManageGuests
                                roomData={roomData}
                                setRoomData={setRoomData}
                                handleCloseBox={handleCloseBox}
                            ></ManageGuests>
                        }
                    </div>
                </div>
                <div className='w-full md:mt-2'>
                    {/* <button onClick={handleRoomSearch} className='btn btn-secondary  w-full h-full text-white font-semibold uppercase'>Search Room</button> */}
                    <RoomSearchButton
                        dateErrorMsg={dateErrorMsg}
                        setDateErrorMsg={setDateErrorMsg}
                        slag={slag}
                        roomData={roomData}
                        totalRooms={totalRooms}
                        totalGuest={totalGuest}
                        adult={adult}
                        child={child}
                        start={start}
                        end={end}
                        setEnd={setEnd}
                    ></RoomSearchButton>
                </div>
            </div>
            {/* This is calander show div  */}
            <div
                className="date-picker-reservation top-0 absolute  left-0 "
                style={{ display: isCalenderShown ? "block" : "none" }}
                ref={datePickerRef}
            >
                <DatePicker
                    className="calender-body"
                    selected={start}
                    onChange={onChange}
                    startDate={start}
                    endDate={end}
                    selectsRange
                    selectsDisabledDaysInRange
                    inline
                    monthsShown={2}
                    minDate={new Date()}
                />
            </div>
        </div>
    )
}

export default RoomChecking