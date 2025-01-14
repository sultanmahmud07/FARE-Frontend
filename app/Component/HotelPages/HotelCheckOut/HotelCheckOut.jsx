"use client"
import Swal from 'sweetalert2'
import Image from "next/image";
import Link from "next/link";
import { BsExclamationCircle } from "react-icons/bs";
import { useContext, useEffect, useState } from "react";
import FormDataHandle from "./FormDataHandle/FormDataHandle";
import { useRouter, useSearchParams } from "next/navigation";
import defaultImage from "@@/assets/default-img/default-img.png"
import axios from 'axios';
import Cookies from 'js-cookie';
import toast from 'react-hot-toast';
import { BASEURL } from "@/Constant";
import { AuthContext } from '@/Context/AuthProvider';

const HotelCheckOut = () => {
    const [token, setToken] = useState(Cookies.get('token'))
    const router = useRouter()
    const searchParams = useSearchParams()
    const checkIn = searchParams.get('checkin');
    const checkOut = searchParams.get('checkout');
    const rooms = searchParams.get('rooms');
    const adult = searchParams.get('adult');
    const child = searchParams.get('child');

    const [totalPriceWithDay, setTotalPriceWithDay] = useState(null)
    if (!token) {
        const queryParams = `checkin=${checkIn}&checkout=${checkOut}&rooms=${rooms}&adult=${adult}&child=${child}`;
        const preRoute = `/hotel/hotel-chekout?${queryParams}`
        if (typeof window !== 'undefined') {
            localStorage.setItem("pre_route", preRoute);
            router.push("/login")
        }
        //  console.log(preRoute)
    }
    const [fromPrimaryData, setFromPrimaryData] = useState({
        name: "",
        number: "",
    })
    const [userAddress, setUserAddress] = useState("")
    const [phone, setPhone] = useState("");
    const [agreedToTerms, setAgreedToTerms] = useState(false);
    const [userId, setUserId] = useState(
        () => {
            if (typeof window !== 'undefined') {
                const userIdFromLocalStorage = localStorage.getItem('user_id');
                return userIdFromLocalStorage
            }
        }
    );
    const [selectedRooms, setSelectedRoom] = useState(
        () => {
            if (typeof window !== 'undefined') {
                const roomDataFromLocalStorage = localStorage.getItem('selected_rooms');
                return roomDataFromLocalStorage
                    && JSON.parse(roomDataFromLocalStorage)
            }
        }
    );
    const [searchData, setSearchData] = useState(
        () => {
            if (typeof window !== 'undefined') {
                const searchDataFromLocalStorage = localStorage.getItem('room_data');
                return searchDataFromLocalStorage
                    && JSON.parse(searchDataFromLocalStorage)
            }
        }
    );
    const [selectedExtraService, setSelectedExtraService] = useState([]);
    const [userData, setUserData] = useState(null);
    const [hotelData, setHotelData] = useState(null);
    const [finalPrice, setFinalPrice] = useState(0);
    const { selectedCoupon, docForCoupon } = useContext(AuthContext);
    console.log(selectedRooms)
    // Convert the date strings to Date objects
    const startDateString = checkIn;
    const endDateString = checkOut;
    const startDate = new Date(startDateString);
    const endDate = new Date(endDateString);
    const timeDifference = endDate - startDate;
    const daysDifference = Math.ceil(timeDifference / (1000 * 60 * 60 * 24));

    // Convert the input date string to a Date object
    const checkInDateObject = new Date(checkIn);
    const checkOutDateObject = new Date(checkOut);
    const options = {
        weekday: 'short', // Short day name (e.g., Fri)
        day: 'numeric',   // Numeric day of the month (e.g., 9)
        month: 'short',   // Short month name (e.g., Jan)
        year: 'numeric',  // Numeric year (e.g., 2024)
    };
    const formattedCheckIn = checkInDateObject.toLocaleDateString('en-US', options);
    const formattedCheckOut = checkOutDateObject.toLocaleDateString('en-US', options);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get(`${BASEURL}/user/${userId}`,
                    {
                        headers: {
                            Accept: 'application/json',
                            'Content-Type': 'application/json',
                            Authorization: localStorage.getItem("token")
                        }
                    }
                );
                // console.log("User Data:", response?.data?.data)
                setUserData(response?.data?.data);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };
        const fetchHotelData = async () => {
            try {
                const response = await axios.get(`${BASEURL}/user/hotel/${selectedRooms[0]?.hotel_id}`,
                    {
                        headers: {
                            Accept: 'application/json',
                            'Content-Type': 'application/json',
                            Authorization: localStorage.getItem("token")
                        }
                    }
                );
                setHotelData(response?.data?.data);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();
        fetchHotelData();

    }, [userId, selectedRooms]);

    const totalRooms = selectedRooms?.map((room, index) => {
        // Use the index to access the corresponding searchDataExample entry
        const searchRoomData = searchData[index];

        return {
            roomId: room.roomId,
            totalRoom: 1, // Default to 1, as each entry represents one room
            totalDays: Number(daysDifference), // Replace with the actual days difference
            roomPrice: room.roomPrice, // Use roomPrice from selectedRooms
            total_adult: searchRoomData ? Number(searchRoomData.adult) : 0, // Extract totalAdult if available
            total_child: searchRoomData ? searchRoomData.child.length : 0       // Calculate total_child from child array length
        };
    });



    // Calculate the total price using reduce
    const totalRoomPrice = selectedRooms?.reduce((acc, room) => {
        // Parse the roomPrice to a number and add it to the accumulator
        return acc + parseFloat(selectedCoupon ? room?.basePrice : room?.roomPrice);
    }, 0); // Initial accumulator value is 0

    let totalPrice = totalRoomPrice // Without coupon 
    if (selectedCoupon) {
        if (selectedCoupon.discType === 'percent') {
          totalPrice = totalRoomPrice - (totalRoomPrice * selectedCoupon.discAmount) / 100;
        } else if (selectedCoupon.discType === 'fixedAmount') {
          totalPrice = totalRoomPrice - selectedCoupon.discAmount;
        }
      }

    const totalExtraServicePrice = selectedExtraService?.reduce((acc, service) => {
        return acc + parseFloat(service?.price);
    }, 0); // Initial accumulator value is 0
    const extraServiceIds = selectedExtraService.map(item => ({ service_id: item._id }));

   
    


    const handleSubmit = async (e) => {
        e.preventDefault();
        setAgreedToTerms(false)
        const parts1 = checkIn.split('/');
        const parts2 = checkOut.split('/');
        const formattedDateCheckIn = `${parts1[1]}/${parts1[0]}/${parts1[2]}`;
        const formattedDateCheckOut = `${parts2[1]}/${parts2[0]}/${parts2[2]}`;
        const primaryContact = {
            name: fromPrimaryData?.name,
            number: phone,
        }
        if(selectedCoupon?._id){
            if(docForCoupon?.type == "defense" || docForCoupon?.type == "membership"){
                toast.error("Please upload your document for coupon verification")
                return;
            }
        }
        // console.log("Ok")
        const bookingData = {
            check_in_date: formattedDateCheckIn,
            check_out_date: formattedDateCheckOut,
            couponID: selectedCoupon?._id || null,
            docForCoupon: docForCoupon || null,
            address: userAddress,
            primaryContact: primaryContact,
            userId: userData?._id,
            bookingInfo: {
                hotelId: hotelData?.hotelId,
                rooms: totalRooms,
            },
            // totalPrice: totalPriceWithDay,
            // total_roo m: totalRoom,
            services: extraServiceIds,
            request: [
                "",
            ]
        }
        try {
            const response = await axios.post(`${BASEURL}/user/booking`, bookingData,
                {
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        Authorization: localStorage.getItem("token")
                    }
                }
            );
            console.log(response?.data);
            if (response?.data?.success) {
                Swal.fire(
                    'Good job!',
                    `${response?.data?.message}`,
                    'success'
                )
                // const queryParams = `checkin=${checkIn}&checkout=${checkOut}&search=&location=${myLocation?.name}`;
                router.push(`/hotel/select-payment?booking_id=${response?.data?.data[0]?.bookingId}`)
                localStorage.removeItem('selected_rooms')
            }
        } catch (error) {
            setAgreedToTerms(true)
            console.error('Error Booking data:', error?.response?.data);
            if (error?.response?.data) {
                // Swal.fire({
                //     icon: "error",
                //     title: "Oops...",
                //     text: "Something went wrong!",
                //     footer: `<p className='flex flex-col gap-1'>
                //     ${
                //         error.response.data.errorMessages.map(msg => <span className='text-red-500'>{msg?.message}</span>) 
                //     }
                //     <span className='text-red-500'>hello</span>
                // </p>`
                // });
                error.response.data.errorMessages.map(msg => toast.error(msg?.message))
            } else {
                // window.alert(error.response.data.message)
                Swal.fire({
                    icon: "error",
                    title: "Oops...",
                    text: "Something went wrong!",
                });
            }

        }
    }
    const handleSubmitCall = (e) => {
        handleSubmit(e);
    };
    useEffect(() => {
        const day = daysDifference == 0 ? 1 : daysDifference;
        setTotalPriceWithDay(totalPrice * day)
    }, [totalPrice, daysDifference])


    const avgDays = daysDifference == 0 ? 1 : daysDifference
    const avgExtraServicePrice = totalExtraServicePrice * avgDays * selectedRooms?.length
    useEffect(() => {
        if (!totalRooms) {
            router.push(`/`)
        }
    }, [totalRooms])

    // console.log("Coupon Doc:",docForCoupon)
    console.log("Selected Coupon:", selectedCoupon)
    return (
        <div className="pt-6">
            <div className='main_container'>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:gap-16 gap-5 md:grid-cols-6 md:mb-20">
                    <div className="left_details md:col-span-4">
                        <div className="flex flex-col gap-5">
                            <FormDataHandle
                                adult={adult}
                                child={child}
                                checkIn={formattedCheckIn}
                                checkOut={formattedCheckOut}
                                phone={phone}
                                setPhone={setPhone}
                                userData={userData}
                                userAddress={userAddress}
                                setUserAddress={setUserAddress}
                                fromPrimaryData={fromPrimaryData}
                                setFromPrimaryData={setFromPrimaryData}
                                selectedRooms={selectedRooms}
                                selectedExtraService={selectedExtraService}
                                setSelectedExtraService={setSelectedExtraService}
                            ></FormDataHandle>
                        </div>
                    </div>
                    <div className="right_side md:col-span-2">
                        <div className="confirm-booking-right text-xs md:text-base bg-white shadow-md">
                            <h2 className="text-center bg-primary p-2 uppercase font-semibold text-sm text-white">booking summary</h2>
                            <div className="img ">
                                {
                                    hotelData?.images[0]?.imageUrl ?
                                        <Image
                                            src={hotelData?.images[0]?.imageUrl}
                                            alt="hotel-image-here"
                                            width={300}
                                            height={200}
                                            className="w-full h-44"
                                        />
                                        :
                                        <Image
                                            src={defaultImage}
                                            alt="hotel-image-here"
                                            width={200}
                                            placeholder="blur"
                                            className="w-full"
                                        />
                                }

                            </div>
                            <div className="other_information p-2 md:p-3 flex flex-col gap-3">
                                <div className="flex flex-col gap-2 text-xs font-semibold uppercase">
                                    <p className="flex items-center justify-between text-[#1A1B1A]"><span>Check in :</span> <span className="text-[#5A8695]">{formattedCheckIn}</span></p>
                                    <p className="flex items-center justify-between text-[#1A1B1A]"><span>Check out :</span> <span className="text-[#5A8695]">{formattedCheckOut}</span></p>
                                    <p className="flex items-center justify-between text-[#1A1B1A]"><span>stay :</span> <span className="text-[#5A8695]"> {avgDays} night</span></p>
                                    <p className="flex items-center justify-end gap-2 text-xs font-normal capitalize md:my-2 text-[#5A8695]"><span>Non-refundable</span> <span className=""> <BsExclamationCircle /></span></p>
                                </div>
                                <div className="flex flex-col gap-2 text-xs md:text-sm font-semibold uppercase">
                                    {
                                        selectedRooms?.map((room, i) => {
                                            return (
                                                <p key={i} className="flex items-center capitalize gap-2 text-[#1A1B1A]">
                                                    <span>{room?.title}</span>
                                                    {/* <span className="text-[#5A8695] text-xs"> ({room?.adult} Adults, {room?.child} child)</span> */}
                                                </p>
                                            )
                                        })
                                    }

                                </div>
                                <div className="pament_amount flex flex-col text-xs gap-2 my-4">
                                    <p className=" flex items-center justify-between  text-[#242424] font-semibold"><span>{selectedRooms?.length} Room * {avgDays} night</span> <span className="w-1/3">BDT {totalRoomPrice} x {avgDays}</span></p>
                                    <p className=" flex items-center justify-between  text-[#242424]">
                                        <span>Spacial coupon</span>
                                        {
                                            selectedCoupon ?
                                                <span className="w-1/3 text-red-500">{selectedCoupon?.discType == "fixedAmount" && "BDT"} - {selectedCoupon?.discAmount} {selectedCoupon?.discType == "percent" && "%"}</span>
                                                :
                                                <span className="w-1/3 text-red-500">BDT 0.00</span>
                                        }
                                    </p>
                                    <p className=" flex items-center justify-between  text-[#242424]"><span>Extra service</span> <span className="w-1/3 text-red-500">BDT {avgExtraServicePrice}</span></p>
                                    <p className='text-xs text-[#5A8695]'>(Price includes TAX & Services)</p>
                                    <h5 className=" flex items-center justify-between font-bold border-t-2 py-2 text-[#242424]"><span>Total Cost</span> <span className="w-1/3">BDT {totalPriceWithDay + avgExtraServicePrice}</span></h5>
                                </div>
                                <div className="flex">
                                    <label className="label cursor-pointer items-center text-xs">
                                        <input
                                            checked={agreedToTerms}
                                            type="checkbox"
                                            className="checkbox border-2 w-5 h-5 me-3 text-blue-600"
                                            onClick={() => setAgreedToTerms(!agreedToTerms)}
                                        />

                                        <span className="label-text text-xs">I accept all
                                            <Link href='/terms-conditions' target='_blank' className='text-blue-700 ms-2'>Terms & Conditions</Link>,
                                            <Link href='/refund-policy' target='_blank' className='text-blue-700 ms-2'>Refund Policy</Link> and
                                            <Link href='/privacy-policy' target='_blank' className='text-blue-700 ms-2'>Privacy & Policy</Link>
                                        </span>
                                    </label>
                                </div>
                            </div>

                            <div
                                className={`font-bold text-sm uppercase p-3 w-full flex items-center justify-between ${agreedToTerms ? 'bg-secondary text-white cursor-pointer' : 'disabled cursor-wait bg-[#009db96e] ' // Add the 'disabled' class when agreedToTerms is false
                                    }`}
                                onClick={agreedToTerms ? handleSubmitCall : null} // Disable onClick when agreedToTerms is false
                            >
                                <input
                                    type="submit"
                                    className=" hidden"
                                />
                                <p className="text-white">pay now                                                                       </p>
                                <p className="text-white">BDT {totalPriceWithDay + avgExtraServicePrice}</p>
                            </div>

                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default HotelCheckOut