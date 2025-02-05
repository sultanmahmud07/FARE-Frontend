"use client"
import location from "@@/assets/home-img/check-box/location.png"
import date from "@@/assets/home-img/check-box/date.png"
import guests from "@@/assets/home-img/check-box/guests.png"
import Image from 'next/image'
import { useEffect, useState, useRef } from "react"
import { BASEURL } from "@/Constant"
import axios from "axios";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import moment from "moment/moment";
import { useSearchParams } from "next/navigation"
import AuthProvider from "@/Context/AuthProvider"
import ShowLocations from "@/app/Component/Shared/CheckAvailibilityBox/ShowLocations/ShowLocations"
import ManageGuests from "@/app/Component/Shared/CheckAvailibilityBox/ManageGuests/ManageGuests"
import SearchButton from "@/app/Component/Shared/CheckAvailibilityBox/SearchButton"

const DefaultDataBox = () => {
    const searchParams = useSearchParams()
    //==========This state for Search Location =============
    const [searchInputValue, setSearchInputValue] = useState(() => {
        if (typeof window !== 'undefined') {
            const selectedLocationFromLocalStorage = localStorage.getItem('location');
            const locationData = JSON.parse(selectedLocationFromLocalStorage);
            return locationData ? locationData.name : '';
        }
        return '';
    });
    const [myLocation, setMyLocation] = useState(() => {
        if (typeof window !== 'undefined') {
            const selectedLocationFromLocalStorage = localStorage.getItem('location');
            const locationData = JSON.parse(selectedLocationFromLocalStorage);
            return locationData ? locationData : '';
        }
        return '';
    });
    const [isLoading, setIsLoading] = useState(false)
    const [locations, setLocations] = useState([])
    const [selectedLocation, setSelectedLocation] = useState("")
    //==========This state for date picker =============
    const datePickerRef = useRef(null);
    // Access the query parameters
    const checkIn = searchParams.get('checkin');
    const checkOut = searchParams.get('checkout');
    const [start, setStart] = useState(checkIn ? new Date(checkIn) : new Date());
    const [end, setEnd] = useState(
        checkOut ? moment(checkOut).toDate() : moment().add(2, "days").toDate()
    );
    const [dataMsg, setDateMsg] = useState("");
    //    const [end, setEnd] = useState(checkOut ? moment(checkOut) : moment().add(2, "days")?._d);
    //    console.log(end)
    // const [start, setStart] = useState(() => {
    //     if (typeof window !== 'undefined') {
    //         const selectStartDateFromLocalStorage = localStorage.getItem('start_date');
    //         return selectStartDateFromLocalStorage
    //             ? new Date(selectStartDateFromLocalStorage)
    //             : new Date();
    //     }
    // });

    // const [end, setEnd] = useState(() => {
    //     if (typeof window !== 'undefined') {
    //         const selectEndDateFromLocalStorage = localStorage.getItem('end_date');
    //         return selectEndDateFromLocalStorage
    //             ? new Date(selectEndDateFromLocalStorage)
    //             : moment().add(2, 'days').toDate();
    //     }
    // });

    // const [start, setStart] = useState(new Date());
    // const [end, setEnd] = useState(moment().add(2, "days"));
    const [isCalenderShown, setIsCalenderShown] = useState(false);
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
    //<<<<<<<<<< This code for only Search Location >>>>>>>>>>>>>
    // ================================================================
    const handleGetInputValue = (event) => {
        const value = event.target.value;
        setSearchInputValue(value);
    };

    const handleSearchLocations = async () => {
        setIsLoading(true)
        try {
            const response = await axios.get(`${BASEURL}/user/locations?searchTerm=${searchInputValue}`,
                {
                    headers: {
                        Accept: "application/json",
                        "Content-Type": "application/json",
                    },
                }
            );
            setLocations(response?.data?.data)
            setIsLoading(false)

            if (searchInputValue == selectedLocation?.name) {
                setLocations([])
            }

            if (searchInputValue == response?.data?.data[0]?.name) {
                setLocations([])
            }
        } catch (error) {
            console.error("Error fetching data:", error);
            setIsLoading(false)
        }
    };
    useEffect(() => {
        if (searchInputValue) {
            handleSearchLocations();
        } else {
            setLocations([])
        }
    }, [searchInputValue]);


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
    // console.log(myLocation)

    return (
        <div id='check_box' className="w-full shadow-md rounded-md z-30 md:relative">
            <div className="bg-[#fff0] p-1 rounded-md">
                <div className='relative grid grid-cols-2 md:grid-cols-5 lg:grid-cols-5 gap-2 md:gap-5 w-full bg-white rounded-md p-2 text-sm text-[#204F5E]'>
                    <div className="p-2 pb-1 mt-2 check_box_border w-full md:relative">
                        <span className='uppercase block mb-2 text-xs'>Search</span>
                        <p className='flex items-center gap-1 text-sm font-semibold relative'>
                            {isLoading ?
                                <span className="w-4 absolute right-0 top-1">
                                    <span className="loading loading-spinner text-success"></span>
                                </span> : null}
                            <span className="w-4">
                                <Image
                                    src={location}
                                    alt="logo"
                                    width={50}
                                    className="w-4"
                                />
                            </span>
                            <input onChange={handleGetInputValue} value={searchInputValue} type="text" className="input text-[#204F5E] text-xs border-none w-full input-xs" placeholder="Dhaka Banani, Dhaka" />
                        </p>

                        {/*==================================================
                        <<<<<<<< Search Location Show box here  >>>>>>>>
                        ===================================================*/}
                        {
                            locations?.length > 0 &&
                            <ShowLocations
                                isLoading={isLoading}
                                locations={locations}
                                setLocations={setLocations}
                                setSearchInputValue={setSearchInputValue}
                                setMyLocation={setMyLocation}
                                setSelectedLocation={setSelectedLocation}
                            ></ShowLocations>
                        }
                    </div>
                    <div className="p-2 pb-1 mt-2 check_box_border w-full">
                        <span className='uppercase block mb-2 text-xs'>Check in</span>
                        <p className='flex items-center gap-1 text-sm font-semibold'>
                            <span>
                                <Image
                                    src={date}
                                    alt="logo"
                                    width={50}
                                    className="w-4"
                                />
                            </span>
                            <span className="cursor-pointer text-xs" onClick={handleCalenderDisplay}>{moment(start).format("D/M/YYYY")}</span>
                        </p>
                    </div>
                    <div className="p-2 pb-1 mt-2 check_box_border w-full">
                        <span className="text-xs text-red-500">{dataMsg}</span>
                        <span className='uppercase block mb-2 text-xs'>Check out</span>
                        <p className='flex items-center gap-1 text-sm font-semibold'>
                            <span>
                                <Image
                                    src={date}
                                    alt="logo"
                                    width={50}
                                    className="w-4"
                                />
                            </span>
                            <span className="cursor-pointer text-xs" onClick={handleCalenderDisplay}> {end != null ? moment(end).format("D/M/YYYY") : "Select End Date"}</span>
                        </p>
                    </div>
                    <div className="p-2 pb-1 mt-2 check_box_border md:relative w-full">
                        <span className='uppercase block mb-2 text-xs'>Guests</span>
                        <p onClick={() => setIsOpenBox(true)} className='flex cursor-pointer items-center gap-1 text-sm font-semibold'>
                            <span>
                                <Image
                                    src={guests}
                                    alt="logo"
                                    width={50}
                                    className="w-4"
                                />
                            </span>
                            <span className=" text-xs">{totalGuest} Guests , {totalRooms} Room </span>
                        </p>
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
                    <div className="pl-3 hidden md:block">
                            <SearchButton
                                setDateMsg={setDateMsg}
                                roomData={roomData}
                                totalRooms={totalRooms}
                                totalGuest={totalGuest}
                                adult={adult}
                                child={child}
                                start={start}
                                end={end}
                                setEnd={setEnd}
                                myLocation={myLocation}
                                setMyLocation={setMyLocation}
                            ></SearchButton>
                        {/* <AuthProvider>
                        </AuthProvider> */}
                    </div>
                </div>
                {/* for only mobile device */}
                <div className="md:hidden mt-2">
                    <AuthProvider>
                        <SearchButton
                            setDateMsg={setDateMsg}
                            roomData={roomData}
                            totalRooms={totalRooms}
                            totalGuest={totalGuest}
                            adult={adult}
                            child={child}
                            start={start}
                            end={end}
                            setEnd={setEnd}
                            myLocation={myLocation}
                            setMyLocation={setMyLocation}
                        ></SearchButton>
                    </AuthProvider>
                </div>
            </div>
            {/* This is calander show div  */}
            <div
                className="date-picker-reservation  absolute  left-0 md:left-44 lg:left-60"
                style={{ display: isCalenderShown ? "block" : "none" }}
                ref={datePickerRef}
            >
                <DatePicker
                    className="calender-body z-10"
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

export default DefaultDataBox