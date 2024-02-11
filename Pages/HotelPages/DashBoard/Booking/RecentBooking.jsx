const RecentBooking = () => {
    return (
        <div  className="bg-white p-5 mt-5">
            <h2 className='common-title-css mb-5'>Recent Booking</h2>
            <div className='grid grid-cols-7 gap-3 boking-data-main'>
                <div className="booking-data">
                    <h5 className="booking-data-title">Hotel name</h5>
                    <p>After Hours Residence</p>
                    <p>Booking id:78</p>
                </div>
                <div className="booking-data">
                    <h5 className="booking-data-title">amount</h5>
                    <p>Total amount : 8400</p>
                    <p>Due amount : 8400</p>

                </div>
                <div className="booking-data">
                    <h5 className="booking-data-title">Guest</h5>
                    <p>Adult: 1</p>
                    <p>Child: 1</p>
                    <p>Room: 1</p>
                </div>
                <div className="booking-data">
                    <h5 className="booking-data-title">Availability</h5>
                    <p>Check In: 2024/01/10</p>
                    <p>Check Out: 2024/01/12</p>
                </div>
                <div className="booking-data">
                    <h5 className="booking-data-title">booking date</h5>
                    <p>2024/01/10</p>
                </div>
                <div className="booking-data">
                    <h5 className="booking-data-title">number</h5>
                    <p>01780605388</p>
                </div>
                <div className="booking-data">
                    <h5 className="booking-data-title">status</h5>
                   <div className="flex flex-col items-start">
                       <button className="booking-data-btn bg-red-600 text-white">Unpaid</button>
                       <button className="booking-data-btn text-[#36D399] border-2 border-[#36D399]">Pay Now</button>
                       <button className="booking-data-btn text-[#1A1B1A] border-2 border-[#1A1B1A]">Cancel</button>
                   </div>
                </div>
            </div>

        </div>
    );
};

export default RecentBooking;
