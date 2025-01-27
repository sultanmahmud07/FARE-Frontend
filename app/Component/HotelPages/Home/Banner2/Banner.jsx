"use client";
import shape from "@@/assets/home-img/banner2/banner2-fram.png";
import Image from "next/image";
import Link from "next/link";

const Banner2 = () => {


    return (
        <section id="banner_2" className="relative mt-5">
            <div className="shap absolute top-[-3px] left-0 w-2/6 md:w-1/5">
                <Image
                    src={shape}
                    alt="shape"
                    width={200}
                    height={200}
                    placeholder="blur"
                    className="w-full"
                />
            </div>
            <div className="main_container">
                <div className="flex items-center justify-center flex-col gap-4 py-20">
                    <h1 className="text-xl md:text-3xl w-full md:w-3/4 text-center">
                    Best Online Hotel Booking in Bangladesh | Fare.com.bd

                    </h1>
                    <p className="text-sm md:text-base w-full text-black text-center">
                        Plan your vacation, Choose your destination & make your booking.
                    </p>
                    {/* <button
                        onClick={playAudio}
                        type="button"
                        className="btn btn-sm bg-white  md:mt-8 px-8 py-1 md:px-10 text-sm md:text-ms text-[#204F5E] hover:bg-primary hover:text-white transition"
                    >
                        Play Sound
                    </button> */}
                    <Link href={"/"}>
                        <button
                            type="button"
                            className="btn btn-sm bg-white  md:mt-8 px-8 py-1 md:px-10 text-sm md:text-ms text-[#204F5E] hover:bg-primary hover:text-white transition"
                        >
                            Book Now
                        </button>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Banner2;
