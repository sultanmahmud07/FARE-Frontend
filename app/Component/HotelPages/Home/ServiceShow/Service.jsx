"use client"
import Image from 'next/image';

const Service = ({ data }) => {
    const { img, des, title, } = data;




    return (
        <div className="single_count flex flex-col justify-center items-center md:my-10 p-2 md:p-5">
           <div className="w-9 md:w-12 mb-4 bg-[#204F5E] p-[6px] rounded-md">
           <Image
                src={img}
                alt="logo"
                width={200}
                className="w-full"
            />
           </div>
            <h4 className="text-xs capitalize text-center md:text-sm md:my-2 font-bold">
                {title}
            </h4>
            <p className='text-xs text-center text-[#5A8695]'>{des}</p>
        </div>
    );
};

export default Service;
