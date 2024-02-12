import shap from "@@/assets/home-img/banner2/banner2-fram.png";

import Image from 'next/image';
import Link from "next/link";

const Banner2 = () => {
  
    return (
        <section id='banner_2' className='relative mt-5'>
            <div className="shap absolute top-[-3px] left-0 w-2/6 md:w-1/5">
                <Image
                    src={shap}
                    alt="logo"
                    width={600}
                    placeholder="blur"
                    className="w-full"
                    sizes="100vw"
                />
            </div>
            <div className="main_container">
              <div className="flex items-center justify-center flex-col gap-6 py-20">
                <h2 className="text-xl md:text-3xl w-full md:w-3/4 text-center">Plan your vacation, Choose your Destination & make your reservation on Fare.com.bd</h2>
               <Link href={"/"}> <button type="button" className="btn bg-white  md:mt-8 px-8 py-1 md:px-14 text-sm md:text-lg text-[#204F5E] hover:bg-primary hover:text-white transition">Book Now</button></Link>
              </div>
            </div>
        </section>
    )
}

export default Banner2