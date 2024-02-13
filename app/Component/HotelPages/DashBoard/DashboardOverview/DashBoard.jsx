import Image from "next/image";
import hotel from "@@/assets/hotel-booking.png";
import airTicket from "@@/assets/airticket.png";
import carRental from "@@/assets/car-rental.png";
import dollar from "@@/assets/dollar.png";

const DashBoard = () => {
    const data = [
        {
            icon:hotel,
            title:'Total Hotel Booking',
            number:5

        },
        {
            icon:airTicket,
            title:'Total Air Ticket',
            number:5

        },
        {
            icon:carRental,
            title:'Total Car rental',
            number:5

        },

    ]
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3  p-5 mt-5">
            {data.map((item,index)=>(
                <div key={index} className='text-center overview-box bg-white py-4 rounded'>
                    <Image
                        src={item.icon}
                        alt="hotel"
                        width={500}
                        height={500}
                        placeholder="blur"
                        className="w-[50px] h-[50] m-auto"
                    />
                    <h2 className='overview-title'>{item.title}</h2>
                    <p className='number-css'>{item.number}</p>
                </div>
            ))}

            <div className='text-center overview-box py-4 bg-white rounded'>
                <Image
                    src={dollar}
                    alt="hotel"
                    width={500}
                    height={500}
                    placeholder="blur"
                    className="w-[50px] h-[50] m-auto"
                />
                <h2 className='overview-title'>BDT 0  <span className='text-[#0F930F]'>PAID</span></h2>
                <p className='overview-title'>BDT 3000  <span className='text-[#FF212E]'>UNPAID</span></p>
            </div>

        </div>
    )
}

export default DashBoard