import location from "@@/assets/home-img/check-box/location.png"
import date from "@@/assets/home-img/check-box/date.png"
import guests from "@@/assets/home-img/check-box/guests.png"
import Image from "next/image";

const SearchLoader = () => {
  return (
    <div id='search_hotel_loader' className='pt-10 md:pt-20'>
        <div className="main_container">
          <div id='check_box' className="w-full shadow-md rounded-md z-30 md:relative">
            <div className="bg-[#fff0] p-1 rounded-md">
              <div className='relative grid grid-cols-2 md:grid-cols-5 lg:grid-cols-5 gap-2 md:gap-5 w-full bg-white rounded-md p-2 text-sm text-[#204F5E]'>
                <div className="p-2 pb-1 mt-2 check_box_border w-full md:relative">
                  <span className='uppercase block mb-2 text-xs'>Search</span>
                  <p className='flex items-center gap-1 text-sm font-semibold relative'>
                    <span className="w-4">
                      <Image
                        src={location}
                        alt="logo"
                        width={50}
                        className="w-4"
                      />
                    </span>
                    <span>Dhaka</span>
                  </p>
                </div>
                <div className="p-2 pb-1 mt-2 check_box_border w-full">
                  <span className='uppercase block mb-2 text-xs'>Check in</span>
                  <p className='flex items-center gap-1 text-sm font-semibold'>
                    <span>
                      <Image
                        src={date}
                        alt="logo"
                        width={50}
                        className="w-4"
                      />
                    </span>
                    <span className="cursor-pointer text-xs">12/04/25</span>
                  </p>
                </div>
                <div className="p-2 pb-1 mt-2 check_box_border w-full">
                  <span className='uppercase block mb-2 text-xs'>Check out</span>
                  <p className='flex items-center gap-1 text-sm font-semibold'>
                    <span>
                      <Image
                        src={date}
                        alt="logo"
                        width={50}
                        className="w-4"
                      />
                    </span>
                    <span className="cursor-pointer text-xs"> 12/04/25</span>
                  </p>
                </div>
                <div className="p-2 pb-1 mt-2 check_box_border md:relative w-full">
                  <span className='uppercase block mb-2 text-xs'>Guests</span>
                  <p className='flex cursor-pointer items-center gap-1 text-sm font-semibold'>
                    <span>
                      <Image
                        src={guests}
                        alt="logo"
                        width={50}
                        className="w-4"
                      />
                    </span>
                    <span className=" text-xs">4 Guests , 2 Room </span>
                  </p>
                </div>
                <div className="pl-3 hidden md:block">
                  <div className='w-full h-full'>
                    <button className='rounded-md  py-3 bg-secondary w-full h-full text-white text-xs font-semibold uppercase'>
                      Check Availability
                    </button>
                  </div>
                </div>
              </div>
              {/* for only mobile device */}
              <div className="md:hidden mt-2">
                <div className='w-full h-full'>
                  <button className='rounded-md  py-3 bg-secondary w-full h-full text-white text-xs font-semibold uppercase'>
                    Check Availability
                  </button>
                </div>
              </div>
            </div>
          </div>


          <div className=" bg-white  w-full">
<p className="pt-40 text-center text-3xl font-bold text-secondary">Loading..</p>
          </div>
        </div>
      </div>
  );
};

export default SearchLoader;
