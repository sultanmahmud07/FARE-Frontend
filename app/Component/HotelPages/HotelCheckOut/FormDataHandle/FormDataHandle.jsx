'use client'
import React, { useEffect, useState } from 'react'
import couponIcon from "@@/assets/payment2/coupon/icon.png"
import Image from 'next/image'
import Link from 'next/link'
import ExtraServices from './ExtraServices/ExtraServices'
import PhoneInput from "react-phone-input-2";
// import "react-phone-input-2/lib/bootstrap.css";
import 'react-phone-input-2/lib/style.css'
import GetCoupon from './GetCoupon/GetCoupon'

const FormDataHandle = ({ selectedExtraService, setSelectedExtraService, checkIn, checkOut, adult, child, userData, selectedRooms, fromPrimaryData, setUserAddress, setPhone, phone, userAddress, setFromPrimaryData }) => {
    const [selectedCoupon, setSelectedCoupon] = useState(null);


    useEffect(() => {
        if (userData) {
            setFromPrimaryData({
                name: userData?.name || '',
                number: userData?.phone || '',
            });
            setUserAddress(userData?.present_address || '');
            setPhone(userData?.phone || "");
        }
    }, [userData, setFromPrimaryData, setPhone, setUserAddress]);
    // console.log("select", fromPrimaryData.name)
    // console.log("select", fromPrimaryData.number)
    // console.log("select", userData)
    return (
        <div className='flex flex-col gap-5 w-full'>
            <div className="box bg-white shadow-md rounded-md p-5 md:p-6">
                <div className="top_item flex flex-col md:flex-row gap-2 md:justify-between">
                    <div className="ll">
                        <h6 className=' text-black font-semibold'>{checkIn} - {checkOut}</h6>
                        <p className='text-sm mt-2'>Room {selectedRooms?.length}:  {adult} Adults, {child} child, 1 King Bed</p>
                    </div>
                    <div className="text-sm border border-primary uppercase text-black font-semibold h-full p-4">
                        review your booking
                    </div>
                </div>
                {/* <div className="box ">
                    <h2 className="text-center bg-primary p-2 my-2 md:my-6 uppercase font-semibold text-base text-white">Customer Details</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 md:gap-5">
                        <label className="form-control capitalize w-full ">
                            <div className="label">
                                <span className="label-text text-sm">GUEST 1 (Adult)</span>
                            </div>
                            <input name='' type="text" placeholder="Type here" className="input shadow rounded  w-full " />
                        </label>
                        <label className="form-control capitalize w-full ">
                            <div className="label">
                                <span className="label-text text-sm">GUEST 2 (Adult)</span>
                            </div>
                            <input name='' type="text" placeholder="Type here" className="input shadow rounded  w-full " />
                        </label>
                        <label className="form-control capitalize w-full ">
                            <div className="label">
                                <span className="label-text text-sm">GUEST 3 (Child)</span>
                            </div>
                            <input name='' type="text" placeholder="Type here" className="input shadow rounded  w-full " />
                        </label>
                        <label className="form-control capitalize w-full ">
                            <div className="label">
                                <span className="label-text text-sm">GUEST 4 (Child)</span>
                            </div>
                            <input name='' type="text" placeholder="Type here" className="input shadow rounded  w-full " />
                        </label>
                    </div>
                </div> */}
            </div>
            <div className="box bg-white shadow-md rounded-md p-5 md:p-6">
                <h2 className="text-center bg-primary p-2 my-2 md:my-6 uppercase font-semibold text-base text-white">PRIMARY CONTACT</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 md:gap-5">
                    <label className="form-control capitalize w-full ">
                        <div className="label">
                            <span className="label-text text-sm">GUEST NAME</span>
                        </div>
                        <input
                            onChange={(e) => setFromPrimaryData({
                                ...fromPrimaryData,
                                name: e.target.value,
                            })}
                            required
                            value={fromPrimaryData?.name}
                            //  defaultValue={userData?.name}
                            name='primary_name' type="text" placeholder="Type here" className="custom_input" />
                    </label>
                    {/* <label className="form-control capitalize w-full ">
                        <div className="label">
                            <span className="label-text text-sm">WHAT'S APP NUMBER</span>
                        </div>
                        <input
                            onChange={(e) => setFromPrimaryData({
                                ...fromPrimaryData,
                                number: e.target.value,
                            })}
                            required
                            value={fromPrimaryData?.number}
                            //  defaultValue={userData?.phone}
                            name='primary_number' type="number" placeholder="+88 01******" className="input shadow-md rounded  w-full " />
                    </label> */}
                    <label className="form-control capitalize w-full ">
                        <div className="label">
                            <span className="label-text text-sm">WHAT'S APP NUMBER</span>
                        </div>
                        <PhoneInput
                            country={"bd"}
                            enableSearch={true}
                            value={phone}
                            onChange={(phone) => setPhone(phone)}
                        />
                    </label>
                    {
                        !userData?.present_address &&
                        <label className="form-control capitalize w-full ">
                            <div className="label">
                                <span className="label-text text-sm">GUEST ADDRESS</span>
                            </div>
                            <input
                                onChange={(e) => setUserAddress(e.target.value)}
                                required
                                value={userAddress}
                                //  defaultValue={userData?.phone}
                                name='primary_address' type="text" placeholder="Enter guest address" className="custom_input" />
                        </label>
                    }
                </div>
            </div>
            {/* GEt coupon component here ============== */}
            <GetCoupon
                selectedCoupon={selectedCoupon}
                setSelectedCoupon={setSelectedCoupon}
                selectedRooms={selectedRooms}
            ></GetCoupon>
              {/* Extra service component here ============== */}
            <ExtraServices
                selectedExtraService={selectedExtraService}
                setSelectedExtraService={setSelectedExtraService}
            ></ExtraServices>
            <div className="box bg-white shadow-md rounded-md p-5 md:p-6">
                <h2 className="text-center bg-primary p-2 my-2 md:my-6 uppercase font-semibold text-base text-white">Cancellation & Refund policy</h2>
                <div className="flex flex-col gap-4">
                    {
                        selectedRooms?.map((room, i) => {
                            // console.log(room)
                            return (
                                <div key={i} className="l">
                                    <h5 className='capitalize mb-2'>{room?.title}</h5>
                                    <ul className='text-xs font-semibold ml-3 flex flex-col gap-1 list-decimal text-[#5A8695]'>
                                        {
                                            room?.policy.length > 0 ?
                                                <>
                                                    {
                                                        room?.policy?.map((policy, i) => {
                                                            return (
                                                                <li key={i}>{policy?.item}</li>
                                                            )
                                                        })
                                                    }
                                                </>
                                                :
                                                <p>No policy found in this room.</p>
                                        }

                                    </ul>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </div>
    )
}

export default FormDataHandle