import star from "@@/assets/home-img/about-us/star.png";
import parsone from "@@/assets/home-img/our-purpose/parsone.png";

import Image from 'next/image';
import Link from "next/link";

const OurPurpose = () => {

    return (
        <section id='our_purpose' className=''>
            <div className="main_container">
                <div className="md:grid grid-cols-1 md:grid-cols-2 gap-y-6 ">
                    <div className="w-full  relative py-36 md:py-0">
                        <div className="w-3/4 z-10 absolute bottom-0 left-0">
                            <Image
                                src={parsone}
                                alt="logo"
                                width={500}
                                placeholder="blur"
                                className="w-full"
                            // sizes="100vw"
                            />
                        </div>
                        {/* for right side */}
                        <div className="w-10 absolute top-[-20px] right-[-30px] md:right-[-84px]">
                                <Image
                                    src={star}
                                    alt="logo"
                                    width={65}
                                    placeholder="blur"
                                    className="w-full"
                                // sizes="100vw"
                                />
                            </div>
                        {/* for right side */}
                        <div className="w-10 absolute top-24 right-80 md:right-28">
                                <Image
                                    src={star}
                                    alt="logo"
                                    width={65}
                                    placeholder="blur"
                                    className="w-full"
                                // sizes="100vw"
                                />
                            </div>
                        {/* for right side */}
                        <div className="w-10 absolute top-40 right-10 md:left-16">
                                <Image
                                    src={star}
                                    alt="logo"
                                    width={65}
                                    placeholder="blur"
                                    className="w-full"
                                // sizes="100vw"
                                />
                            </div>
                        {/* for right side */}
                        <div className="w-10 absolute bottom-5  md:left-[-50px]">
                                <Image
                                    src={star}
                                    alt="logo"
                                    width={65}
                                    placeholder="blur"
                                    className="w-full"
                                // sizes="100vw"
                                />
                            </div>
                    </div>
                    <div className=" w-full py-6 md:py-0 md:pl-32">
                        <h4 className='text-2xl lg:text-3xl font-semibold md:pt-12 my-5  '>Our purpose</h4>
                        <p className="text-xs mb-3">The primary goal of a hotel reservation website is to facilitate seamless, convenient, and satisfying booking experiences for potential guests.</p>
                        <p className="text-xs mb-3">A hotel reservation website is main objective is to expedite the booking process by guaranteeing an intuitive user interface for simple room selection, safe payment processing, and the display of distinctive features. Its goals are to deliver a smooth, customized experience, build confidence, and turn visitors into happy, booked guests.</p>
                        <div className="flex items-center justify-start gap-5 w-full my-5 md:mt-8 md:pb-3">
                            <button type="button" className="py-3  rounded-full shadow bg-secondary  px-8  md:px-14 text-xs  text-white hover:bg-primary hover:text-white transition">Get in touch</button>
                           <Link href={"/"}> <button type="button" className="py-3 rounded-full border shadow bg-white   px-8  md:px-14 text-xs  text-[#204F5E] hover:bg-primary hover:text-white transition">Book Now</button></Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default OurPurpose