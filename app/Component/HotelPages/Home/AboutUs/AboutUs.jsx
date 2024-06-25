import img1 from "@@/assets/home-img/about-us/1.png";
import img2 from "@@/assets/home-img/about-us/2.png";
import img3 from "@@/assets/home-img/about-us/3.png";
import img4 from "@@/assets/home-img/about-us/4.png";
import star from "@@/assets/home-img/about-us/star.png";

import Image from 'next/image';

const AboutUs = () => {

    return (
        <section id='about_us' className='py-10 md:py-14'>
            <div className="main_container">
                <div className='text-center md:py-5 md:mb-5'>
                    {/* <h2 className='text-center text-4xl lg:text-4xl font-semibold pt-3 '>About <span className='text-primary'>Us</span></h2> */}
                    <h2 className='text-center text-2xl lg:text-3xl font-semibold'>
                        Why <span className='text-primary'>Fare</span></h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6">
                    <div className="w-full md:pr-32">
                        <h4 className='text-md lg:text-xl font-semibold my-3 md:mb-6'>For hassle free and cost saving, people depend on Fare.com.bd and confirm their booking.</h4>
                        <div className="flex flex-col gap-3 md:gap-6 mt-3 lg:mt-5">
                            <div className="flex gap-2 md:gap-4">
                                <div className="w-8 text-sm md:w-11 text-primary font-bold">01.</div>
                                <div className="">
                                    <h6 className="text-sm font-semibold mb-2">Search Simply</h6>
                                    <p className="text-xs">Search through large number of hotels in just a few seconds.</p>
                                </div>
                            </div>
                            <div className="flex gap-2 md:gap-4">
                                <div className="w-8 text-sm md:w-11 text-primary font-bold">02.</div>
                                <div className="">
                                    <h6 className="text-sm font-semibold mb-2">Compare Confidently</h6>
                                    <p className="text-xs">Compare your designated hotel prices from different categories hotels</p>
                                </div>
                            </div>
                            <div className="flex gap-2 md:gap-4">
                                <div className="w-8 text-sm md:w-11 text-primary font-bold">03.</div>
                                <div className="">
                                    <h6 className="text-sm font-semibold mb-2">Save Big</h6>
                                    <p className="text-xs">Find a fantastic offer to your stay reserve on our website. </p>
                                </div>
                            </div>
                        </div>
                        {/* <div className="flex flex-col gap-4 md:gap-6 mt-3 lg:mt-5">
                            <div className="flex gap-2 md:gap-4">
                                <div className="w-8 md:w-11 text-primary font-bold">01.</div>
                                <div className="">
                                    <h6 className="text- font-semibold mb-2">Convenience/Comfort :</h6>
                                    <ul className="text-sm list-disc">
                                        <li>Search and book travel arrangements 24/7</li>
                                        <li>Compare prices from different travel companies </li>
                                    </ul>
                                </div>
                            </div>
                            <div className="flex gap-2 md:gap-4">
                                <div className="w-8 md:w-11 text-primary font-bold">02.</div>
                                <div className="">
                                    <h6 className="text- font-semibold mb-2">Transparency :</h6>
                                    <ul className="text-sm list-disc">
                                        <li>How online booking offers more transparency  for customers. </li>
                                    </ul>
                                </div>
                            </div>
                            <div className="flex gap-2 md:gap-4">
                                <div className="w-8 md:w-11 text-primary font-bold">03.</div>
                                <div className="">
                                    <h6 className="text- font-semibold mb-2">Cost Savings :</h6>
                                    <ul className="text-sm list-disc">
                                        <li>Fare.com.bd can be save money, Fare.com.bd have access to various discounts and can often find the best deals on hotel booking.</li>
                                    </ul>
                                </div>
                            </div>
                        </div> */}
                    </div>
                    <div className="grid grid-cols-2 w-full md:pr-32">
                        <div className="w-full flex items-center relative">
                            <Image
                                src={img1}
                                alt="logo"
                                width={600}
                                placeholder="blur"
                                className="w-1/2 h-1/2"
                            />
                            <div className="w-10 absolute bottom-16 right-16">
                                <Image
                                    src={star}
                                    alt="logo"
                                    width={65}
                                    placeholder="blur"
                                    className="w-full"
                                />
                            </div>
                        </div>
                        <div className="w-full flex items-end relative">
                            <Image
                                src={img2}
                                alt="logo"
                                width={500}
                                placeholder="blur"
                                className="w-11/12"
                            />
                            <div className="w-10 absolute bottom-0 right-[-30px] md:right-[-84px]">
                                <Image
                                    src={star}
                                    alt="logo"
                                    width={65}
                                    placeholder="blur"
                                    className="w-full"
                                />
                            </div>
                        </div>
                        <div className="w-full flex items-start justify-end">
                            <Image
                                src={img3}
                                alt="logo"
                                width={600}
                                placeholder="blur"
                                className="w-4/5"
                            />
                        </div>
                        <div className="w-full flex items-center justify-center">
                            <Image
                                src={img4}
                                alt="logo"
                                width={600}
                                placeholder="blur"
                                className="w-1/3"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AboutUs