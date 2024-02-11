;

const AllTransaction = () => {
    const transactionData = [
        {
            payment_method: "bKash",
            user_id: "U-658452",
            order_id: "O-658452",
            booking_id: "B-457589",
            hotel_id: "H-54",
            amount: "5000",
            transaction_id: "T-46857",
            paymentID: "P-87549",
            account: "01770277616",
            note: "your requirement. Here's how you can achieve this in your Next.js component.",
        },
        {
            payment_method: "Nagad",
            user_id: "U-658452",
            order_id: "O-658452",
            booking_id: "B-457589",
            hotel_id: "H-54",
            amount: "5000",
            transaction_id: "T-46857",
            paymentID: "P-87549",
            account: "01770277616",
            note: "your requirement. Here's how you can achieve this in your Next.js component.",
        },
    ]
    return (
        <div className="bg-white md:p-5">
            <h2 className='common-title-css p-5 md:p-0 mb-5 text-center md:text-start'>All Transaction</h2>
            {/* {
                transactionData?.map((item, index) => (
                    <div key={index} className='grid md:grid-cols-4 grid-cols-2 gap-3 boking-data-main text-center'>
                        <div className="booking-data">
                            <h5 className="booking-data-title">Booking id</h5>
                            <p>{item.booking_id}</p>
                        </div>
                        <div className="booking-data">
                            <h5 className="booking-data-title">Amount</h5>
                            <p>{item.amount}</p>
                        </div>
                        <div className="booking-data">
                            <h5 className="booking-data-title">Payment method</h5>
                            <p>{item.payment_method}</p>
                        </div>
                        <div className="booking-data">
                            <h5 className="booking-data-title">Transaction id</h5>
                            <p>{item.transaction_id}</p>
                        </div>


                    </div>
                ))
            } */}
            <h3 className='text-center text-gray-400 mt-4'>No Transaction available</h3>
        </div>
    );
};

export default AllTransaction;
