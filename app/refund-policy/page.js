import {FaRegDotCircle} from "react-icons/fa";

export const metadata = {
    title: "Refund Policy | Fare.com.bd - Online Hotel Booking in Bangladesh",
    description: "Learn about Fare.com.bd's refund policy for online hotel and flight bookings. Understand the terms for cancellations and refunds.",
  };
  
const RefundPolicy = () => {
    return (
        <div className='my-8 mt-14 md:mt-32'>
        <div className='main_container mission-vision-main'>
            <h1 className='text-3xl font-semibold mb-4 text-center'>Refund Policy</h1>
            <p className='mission-and-vision-des'>Fare.com.bd, we always trying to provide the best and fast
                service to our customers.<br/>
                Any booking cancellation & refund policy of Fare.com.bd is as follows: <br/>
                Fare.com.bd will follow proper Hotel's policy for booking cancellation. <br/>
                Few bookings may be non-refundable; it's meaning you will not be acceptable for a refund if you
                cancel your booking. Generally Non-refundable bookings will be clearly marked on our platform
                before you confirm your booking.
            </p>
            <div className='my-5 fare-mission-and-vision'>
                <h4 className='text-md font-bold'>Refund Eligibility</h4>
                <p>You may be acceptable for a refund if you meet the following conditions:</p>
                <ul className='ps-8'>
                    <li><span className='pe-2'><FaRegDotCircle/></span>You made your booking through Fare.com.bd
                        platform.
                    </li>
                    <li><span className='pe-2'><FaRegDotCircle/></span>You cancelled your booking within the
                        cancellation period assigned by fare.com.bd partner or fare.com.bd own cancellation
                        policy, which is longer.
                    </li>
                    <li><span className='pe-2'><FaRegDotCircle/></span>And you didn’t use or check into the
                        booked accommodation.
                    </li>
                </ul>
            </div>
            <div className='my-5 fare-mission-and-vision'>
                <h4 className='text-md font-bold'>Refund Process</h4>
                <ul className='ps-8'>
                    <li><span className='pe-2'><FaRegDotCircle/></span>Fare.com.bd will complete your refund
                        within 7 working days.
                    </li>
                    <li><span className='pe-2'><FaRegDotCircle/></span>Your refund will be credited back to the
                        main payment method used for your booking,
                        if you do not request otherwise.
                    </li>
                </ul>
            </div>
            <div className='my-5 fare-mission-and-vision'>
                <h4 className='text-md font-bold'>Charges</h4>
                <p>Fare.com.bd service charges are non-refundable, if your booking is cancelled by our partner
                    or due to a technical issue on our own platform. We will refund your service charges.</p>
            </div>
            <div className='my-5 fare-mission-and-vision'>
                <h4 className='text-md font-bold'>Changes to Refund Policy</h4>
                <p>We may update our refund policy from time to time to reflect changes in our practices or
                    legal obligations. We encourage you to review our refund policy periodically for any
                    updates.</p>
            </div>
            <div className='my-5 fare-mission-and-vision'>
                <h4 className='text-md font-bold'>Note</h4>
                <p>Booking for black-out dates are not cancellable or refundable. </p>
                <p>In the issues of national emergency, lockdown, political unrest, or natural disaster, our standard refund policy may not be applicable.</p>
            </div>

        </div>
    </div>
    );
};

export default RefundPolicy;
