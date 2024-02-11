
import m1 from "@@/assets/footer-img/peyment-mathod/1.png";
import m2 from "@@/assets/footer-img/peyment-mathod/2.png";
import m3 from "@@/assets/footer-img/peyment-mathod/3.png";
import m4 from "@@/assets/footer-img/peyment-mathod/4.png";
import m5 from "@@/assets/footer-img/peyment-mathod/5.png";
import { FiCheck } from "react-icons/fi";
import Image from 'next/image';

const PropertyPolicy = () => {
    const paymentMathod = [
        {
            id: 1,
            name: "",
            mathod: m1,
            link: "/"
        },
        {
            id: 2,
            name: "",
            mathod: m2,
            link: "/"
        },
        {
            id: 3,
            name: "",
            mathod: m3,
            link: "/"
        },
        {
            id: 4,
            name: "",
            mathod: m4,
            link: "/"
        },
        {
            id: 5,
            name: "",
            mathod: m5,
            link: "/"
        },
    ]
    const policies = [
        {
            id: 1,
            title: "Check-in",
            des: "Check-in ends at noon, with a start time of 1 PM. Available for contactless check-in Fast check-in is offered."
        },
        {
            id: 1,
            title: "Visitors",
            des: " comfort, hospitality, and luxury."
        },
        {
            id: 1,
            title: "Check-out",
            des: "Check-out before noon Available for contactless checkout Available for quick check-out"
        },
        {
            id: 1,
            title: "Children & Extra Bed",
            des: "Kids are welcome. Cribs (infant beds) are not available; rollaway/extra beds are offered for BDT 25.0 per night."
        },
        {
            id: 1,
            title: "Pets",
            des: "Service animals and pets are not permitted."
        },
    ]
    return (
        <div className='grid grid-cols-1 md:grid-cols-8 md:gap-3 my-4 md:my-6 bg-white p-5 md:py-9 rounded-md shadow '>
            <div className="col-span-2">
                <h2 className='text-2xl my-3'>Hotel/ Property Policies</h2>
            </div>
            <div className="col-span-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 py-3">
                    {
                        policies.map((item, i) => {
                            return (
                                <div key={i} className="">
                                    <p className='text-black font-semibold text-sm md:text-base mb-3'>{item.title}</p>
                                    <p className='flex items-center gap-2 text-sm'>{item.des}</p>
                                </div>
                            )
                        })
                    }
                    <div className="w-full">
                    <p className='text-black font-semibold text-sm md:text-base mb-3'>Property payment types</p>
                        <div className="flex items-center gap-2 ">
                            {
                                paymentMathod.map((mathod, i) => {
                                    return (
                                        <div key={i} className="l">
                                            <Image
                                                src={mathod.mathod}
                                                alt="logo"
                                                width={100}
                                                placeholder="blur"
                                                className="w-10 md:w-14"
                                                sizes="100vw"
                                            />
                                        </div>
                                    )
                                })
                            }
                        </div>
                        <p className='text-xs text-center md:text-sm md:text-end md:tracking-[3px] text-white  mt-4'>THIS PAYMENT METHOD IS ACCEPTED BY US</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PropertyPolicy