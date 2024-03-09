"use client"
import { BASEURL } from '@/Constant';
import axios from 'axios';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react'

const ExtraServices = () => {
    const [selectedRooms, setSelectedRoom] = useState(
        () => {
            if (typeof window !== 'undefined') {
                const roomDataFromLocalStorage = localStorage.getItem('selected_rooms');
                return roomDataFromLocalStorage
                    && JSON.parse(roomDataFromLocalStorage)
            }
        }
    );
    const [hotelServices, setHotelServices] = useState(null);
    const [selectedExtraService, setSelectedExtraService] = useState([]);
    const router = useRouter()
    const searchParams = useSearchParams()
    const checkIn = searchParams.get('checkin');

    const fetchHotelServicesData = async () => {
        try {
            const response = await axios.get(`${BASEURL}/user/service/${selectedRooms[0]?.hotel_id}`,
                {
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        Authorization: localStorage.getItem("token")
                    }
                }
            );
            console.log(response)
            setHotelServices(response?.data?.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
    useEffect(() => {
        fetchHotelServicesData();
    }, [])

    const handleExtraServiceAdd = (item) => {
        const { _id, title, price } = item;
        const isItemAlreadySelected = selectedExtraService.some(
            (service) =>
                service._id === _id
        );
        if (!isItemAlreadySelected) {
            const newSelectedFacilities = [
                ...selectedExtraService,
                { title: title, _id: _id, price: price },
            ];
            setSelectedExtraService(newSelectedFacilities);
        }
    };
    // console.log(selectedExtraService)
    return (
        <div className={`box bg-white ${hotelServices?.length > 0 ? "block" : "hidden"} shadow-md rounded-md p-5 md:p-6`}>
            <h2 className="text-center bg-primary p-2 my-2 md:my-6 uppercase font-semibold text-base text-white">Extra Services</h2>
            {
                hotelServices?.length > 0 ?
                    <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 p-2 bg-[#D5F1F1]">
                        {
                            hotelServices?.map((item, i) => {
                                return (
                                    <label onClick={() => handleExtraServiceAdd(item)} key={i} className="flex cursor-pointer relative text-sm flex-col items-center justify-start gap-2 bg-white p-3 ">
                                        <p className="flex flex-col gap-2 pt-2">
                                            <span className="text-sm text-center text-black">{item.title}</span>
                                            <span className="text-sm text-center text-black font-bold">BDT {item.price}</span>
                                            <input checked={false} type="checkbox" className="checkbox absolute right-2 top-2 checkbox-success checkbox-xs" />
                                        </p>
                                    </label>
                                )
                            })
                        }
                    </div>
                    :
                    <p>No extra service available in this property!</p>
            }
        </div>
    )
}

export default ExtraServices