"use client"
import Image from 'next/image'

import success from "@@/assets/payment2/payment-status/payment-success.png"
import failed from "@@/assets/payment2/payment-status/payment-pailed.png"
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'

const PaymentStatus = () => {
    const router = useRouter()
    const searchParams = useSearchParams()
    const status = searchParams.get('payment_status');
    const statusCode = searchParams.get('statusCode');
    // console.log(status)
    return (
        <div className="ll">
            <div className="main_container flex items-center justify-center">
                {/* Payment successfull  */}
                {
                    statusCode == 200 &&
                    <div className="main-box bg-white shadow w-full md:w-1/2 flex flex-col gap-5 items-center justify-center p-7 py-14">
                        <Image
                            src={success}
                            alt="logo"
                            width={300}
                            height={200}
                            className="w-32 md:w-52"
                        />
                        <h3 className='font-semibold text-2xl text-secondary'>Payment Successfull!</h3>
                        <p>Successfully made payment and hotel booking</p>
                        <Link href={`/`}><button className='btn bg-secondary shadow rounded-full uppercase btn-secondary text-white btn-sm px-5'>Go to booking</button></Link>
                    </div>
                }
                {
                    status == 0 &&
                    <div className="main-box bg-white shadow w-full md:w-1/2 flex flex-col gap-5 items-center justify-center p-7 py-14">
                        <Image
                            src={failed}
                            alt="logo"
                            width={300}
                            height={200}
                            className="w-32 md:w-52"
                        />
                        <h3 className='font-semibold text-2xl text-[#FA113D]'>Payment Failed!</h3>
                        <p>Unsuccessfully made payment and hotel booking</p>
                        <Link href={`/`}><button className='btn bg-[#FA113D] btn-secondary shadow rounded-full uppercase  text-white btn-sm px-5'>Go to booking</button></Link>
                    </div>
                }
                {/* Payment Cancel  */}
                {/* <div className="main-box bg-white shadow w-full md:w-1/2 flex flex-col gap-5 items-center justify-center p-7 py-14">
                   
                    <h3 className='font-semibold text-2xl text-[#FA113D]'>Cancel Booking</h3>
                    <p>Are you sure you want to cancel your hotel bookings?</p>
                    <Link href={`dashboard/booking/details`}><button className='btn bg-[#FA113D] btn-secondary shadow rounded-full uppercase  text-white btn-sm px-5'>Go to booking</button></Link>
                </div> */}
            </div>
        </div>
    )
}

export default PaymentStatus