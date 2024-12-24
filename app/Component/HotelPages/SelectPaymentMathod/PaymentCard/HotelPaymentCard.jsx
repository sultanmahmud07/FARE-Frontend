const HotelPaymentCard = ({bookingData}) => {
    const {dueAmount, paybleAmount } = bookingData;
    return (
        <div className="flex flex-col gap-2 py-5">
            <div className="flex font-semibold text-sm w-full justify-between items-center gap-3 border-b">
                <span>Payable Amount:</span> <span>BDT {paybleAmount}</span>
            </div>
            {/*<div className="flex font-semibold w-full pb-1 justify-between items-center gap-3 border-b">*/}
            {/*    <span>Gateway Fee:</span> <span>BDT 0.00</span>*/}
            {/*</div>*/}
            <div className="flex text-sm font-semibold w-full justify-between items-center gap-3">
                <span>Total Amount:</span> <span>BDT {paybleAmount}</span>
            </div>
        </div>
    );
};

export default HotelPaymentCard;
