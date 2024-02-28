"use client"

import { BASEURL } from "@/Constant";
import axios from "axios";
import { useEffect, useState } from "react";

const PropertyFAQ = ({singleHotelData}) => {
    const [faq, setFaq] = useState('')
    // console.log(singleHotelData)
        // User profile data load here =======================
        const fetchBookingData = async () => {
            try {
                const response = await axios.get(`${BASEURL}/user/faqs/${singleHotelData.data._id}`,
                    // {
                    //     headers: {
                    //         Accept: 'application/json',
                    //         'Content-Type': 'application/json',
                    //         Authorization: localStorage.getItem("token")
                    //     }
                    // }
                );
                // console.log(response)
                setFaq(response?.data?.data);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };
        useEffect(() => {
            if (singleHotelData?.data?._id) {
                fetchBookingData()
            }
        }, [singleHotelData?.data?._id]);
        console.log(faq[0])
    const data = [
        {
            title: "When is check-in time?",
            dis: `${faq[0]?.answer_1}`
        },
        {
            title: "Is there any parking fees?",
            dis: `${faq[0]?.answer_2}`
        },
        {
            title: "What is check-out time? ",
            dis: `${faq[0]?.answer_3}`
        },
        {
            title: "Does this hotel allow pets?",
            dis: `${faq[0]?.answer_4}`
        },
        {
            title: "Does this hotel provide airport shuttle service?",
            dis: `${faq[0]?.answer_5}`
        },
        {
            title: "Does this hotel have pool?",
            dis: `${faq[0]?.answer_6}`
        },
        {
            title: "Does they provide breakfast?",
            dis: `${faq[0]?.answer_7}`
        },
        {
            title: "Does this hotel have GYM?",
            dis: `${faq[0]?.answer_8}`
        },
        {
            title: "Does this hotel have SPA?",
            dis: `${faq[0]?.answer_9}`
        },
        {
            title: "Does this hotel have BAR?",
            dis: `${faq[0]?.answer_10}`
        },
    ]
    return (
        <div className='grid grid-cols-1 md:grid-cols-8 md:gap-3 my-4 md:my-6 bg-white p-5 md:py-9 rounded-md shadow '>
            <div className="col-span-2">
                <h2 className='text-2xl my-3'>Frequently asked question</h2>
            </div>
            <div className="col-span-6">
                <div className="faq_container grid grid-cols-2 gap-5 gap-y-0">
                    {
                        data.map((item, i) => {
                            return (
                                <div key={i} className="collapse rounded-none collapse-arrow ">
                                    <input type="radio" name="my-accordion-2" />
                                    <div className="collapse-title text-sm p-0   font-semibold">
                                        {item.title}
                                    </div>
                                    <div className="collapse-content text-sm p-0 m-0">
                                        <p>{item.dis}</p>
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </div>
    )
}

export default PropertyFAQ