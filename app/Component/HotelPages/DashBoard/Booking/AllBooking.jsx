const AllBooking = ({AllBookingData}) => {
    console.log(AllBookingData)
    return (
        <div className="bg-white md:p-5 mt-5">
            <h2 className='common-title-css p-5 md:p-0 mb-5 text-center md:text-start'>All Booking</h2>
            <h3 className='text-center text-gray-400 mt-4'>No Booking available</h3>
            {/* {
                AllBookingData?.data?.map((item, index) => (
                    <div key={index} className='grid md:grid-cols-7 grid-cols-2 gap-3 boking-data-main'>
                        <div className="booking-data">
                            <h5 className="booking-data-title">Hotel name</h5>
                            <p>{item.hotel_name}</p>
                            <p>Booking id:{item.booking_id}</p>
                        </div>
                        <div className="booking-data">
                            <h5 className="booking-data-title">amount</h5>
                            <p>Total amount : {item.amount}</p>
                            <div>
                                {item.paymentStatus === 'paid' ? (
                                    <span>Due amount:0</span>
                                ) : (
                                    <p>Due amount: {item.amount}</p>
                                )}
                            </div>

                        </div>

                        <div className="booking-data">
                            <h5 className="booking-data-title">Guest</h5>
                            <p>Adult:{item.adult}</p>
                            <p>Child: {item.child}</p>
                            <p>Room: {item.room}</p>
                        </div>
                        <div className="booking-data">
                            <h5 className="booking-data-title">Availability</h5>
                            <p>Check In: {item.check_in}</p>
                            <p>Check Out: {item.check_out}</p>
                        </div>
                        <div className="booking-data">
                            <h5 className="booking-data-title">booking date</h5>
                            <p>{new Date(item.booking_date).toLocaleDateString('en-US')}</p>
                        </div>
                        <div className="booking-data">
                            <h5 className="booking-data-title">Number</h5>
                            <p>{item.number}</p>
                        </div>
                        <div className="booking-data">
                            <h5 className="booking-data-title">status</h5>
                            <div className="flex flex-col items-start">
                                <button
                                    className="booking-data-btn bg-red-600 text-white ">{item.paymentStatus}</button>
                                <button className="booking-data-btn text-[#36D399] border-2 border-[#36D399]">Pay Now
                                </button>
                                <button className="booking-data-btn text-[#1A1B1A] border-2 border-[#1A1B1A]">Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                ))
            } */}
        </div>
    );
};

export default AllBooking;
