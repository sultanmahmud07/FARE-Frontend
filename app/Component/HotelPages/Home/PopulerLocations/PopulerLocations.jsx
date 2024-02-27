
import fram from "@@/assets/home-img/popular-places/Frame.png"
import Image from 'next/image'
import PopulerLocationSlider from './PopulerLocationSlider'
import getPopulerLocations from '@/app/lib/getPopulerLocations'

const PopulerLocations = async () => {
    const populerPlaces = await getPopulerLocations()

    // console.log("populerPlaces", populerPlaces.data)
    return (
        <section className='pb-40 md:pb-60 lg:pb-72'>
            <div id='populer_location' className='py-5 md:py-10 lg:py-16 relative'>
                <div className="main_container ">
                    <div className='relative mx-12 md:mx-28'>
                        <div className='text-center md:py-5 md:mb-5 '>
                            <h2 className='text-center text-2xl lg:text-4xl font-semibold pt-3 text-white'>One of the Most Popular Places in the Bangladesh</h2>
                        </div>
                        <div className="h-72 md:h-96">
                            {/* For design ============================== */}
                        </div>
                        {/* projects card  */}

                        <div className="absolute top-20  left-0 w-full z-40">
                            {/* <div className='main_container md:px-24 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-12 pt-6'>
                            {
                                populerLocation?.map(location => <Location
                                    key={location.id}
                                    data={location}
                                ></Location>)
                            }


                        </div> */}
                            <PopulerLocationSlider data={ populerPlaces.data}></PopulerLocationSlider>
                        </div>
                    </div>
                </div>

                {/* bottom layout tor designing  */}
                <div id='populer_location_overlay' className="absolute bottom-[-1px] left-0 w-full">
                    <Image
                        src={fram}
                        alt="logo"
                        width={600}
                        placeholder="blur"
                        className="w-full  rounded-t-md"
                        sizes="100vw"
                    />
                </div>
            </div>
        </section>
    )
}

export default PopulerLocations