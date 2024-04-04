"use client"
import { useState } from "react";
import { FaList } from "react-icons/fa6";
import { FaTreeCity } from "react-icons/fa6";
import { TfiLayoutGrid2 } from "react-icons/tfi";
import HotelCard from "./HotelCard/HotelCard";
import { useRouter, useSearchParams } from "next/navigation";
import FilterHotel from "./FilterHotel/FilterHotel";
import { BsFilterCircle } from "react-icons/bs";
const HotelListBox = ({ searchHotels }) => {
    const router = useRouter()
    const searchParams = useSearchParams()
    const checkIn = searchParams.get('checkin');
    const checkOut = searchParams.get('checkout');
    const totalGuest = searchParams.get('total_guest');
    const adult = searchParams.get('adult');
    const child = searchParams.get('child');
    // console.log("first", searchHotels)

    const [grid, setGrid] = useState(false)

    //===== This data for Filter component =======//
    const filterData = {
        checkIn: checkIn,
        checkOut: checkOut,
        adult: adult,
        child: child,
        totalGuest: totalGuest
    };
    console.log(grid)
    return (
        <div className="grid grid-cols-1 md:grid-cols-8 gap-5 mt-4 md:mt-16">
            <div className="left_filter_side col-span-2 hidden md:block">
                <FilterHotel
                    filterData={filterData}
                ></FilterHotel>
            </div>
            <div className="right_hotel_side col-span-6 ">
                <div className="box">
                    <div className="top_items grid grid-cols-1 md:grid-cols-2 gap-2">
                        <h5 className="text-md text-gray-400 mt-2">YOU FOUND {searchHotels?.data?.length} {searchHotels?.data.length > 0 && `HOTEL FROM BDT ${searchHotels?.meta?.maxRoomPrice}-${searchHotels?.meta?.minRoomPrice}`}</h5>
                        <div  onClick={() => document.getElementById('my_modal_3').showModal()} className="modult_container cursor-pointer md:hidden flex items-center gap-3 font-semibold ">
                            <span>Filter</span>
                            <span className="w-7 h-7 font-bold text-2xl bg-white text-secondary rounded-full"><BsFilterCircle /></span>
                            <dialog id="my_modal_3" className="modal">
                                <div className="modal-box">
                                    <form method="dialog">
                                        {/* if there is a button in form, it will close the modal */}
                                        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                                    </form>
                                    <FilterHotel
                                        filterData={filterData}
                                    ></FilterHotel>
                                </div>
                            </dialog>
                        </div>
                        <div className="hidden md:block">
                            <div className="flex items-center justify-end gap-2 md:gap-7">
                                <span>View</span>
                                <div className="flex items-center justify-center gap-2">
                                    <p onClick={() => setGrid(false)} className={`${grid ? "bg-white" : "bg-secondary text-white"}  shadow-md text-black h-10 w-10 flex items-center justify-center rounded-md cursor-pointer text-xl font-bold`}><span className=""><FaList /></span></p>
                                    <p onClick={() => setGrid(true)} className={`${!grid ? "bg-white" : "bg-secondary text-white"} shadow-md text-black h-10 w-10 flex items-center justify-center rounded-md cursor-pointer text-xl font-bold`}><span className=""><TfiLayoutGrid2 /></span></p>
                                </div>
                                <select className="select select-bordered h-10 select-sm bg-white max-w-sm shadow-md">
                                    <option>Low to High</option>
                                    <option>High to Low</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    {/*<<<<<<<<<<<<<<<<<<<<<<< Hotel List Show hare >>>>>>>>>>>>>>>>>>>>>> */}
                    {
                        searchHotels?.data.length > 0 ?
                            <div className={`hotel_list_show grid gap-3 md:gap-5 pt-3 ${grid ? "grid-cols-2" : "grid-cols-1"}`}>
                                {
                                    searchHotels?.data?.map((hotel, i) => {
                                        return (
                                            <HotelCard key={hotel.id} hotel={hotel} grid={grid}></HotelCard>
                                        )
                                    })
                                }
                            </div>
                            :
                            <div className="flex items-center justify-center flex-col gap-4">
                                <p className="text-5xl text-secondary text-center my-4"><FaTreeCity /></p>
                                <h3 className="text-md text-gray-500 text-center uppercase">There are no available properties for your info</h3>
                            </div>
                    }

                </div>
            </div>
        </div>
    )
}

export default HotelListBox