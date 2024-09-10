
import Accomadation from './Accomadation'
import getTopHotels from '@/app/lib/getTopHotels'
import OurAccommodationSlider from './OurAccomodationSlider'

const OurAccomodation = async () => {
    const ourTopAccomodations = await getTopHotels()
    // console.log("Top Hotels:", ourTopAccomodations?.data)

    return (
        <div id='our_accodation' className='py-5 md:py-8 lg:py-14 '>
            <div className="main_container">
                <div className=''>
                    <div className='text-center md:py-5'>
                        <h2 className='text-center text-2xl lg:text-3xl font-semibold '>Our Best <span className='text-primary'>Accommodations</span></h2>
                    </div>

                    <OurAccommodationSlider data={ourTopAccomodations?.data}></OurAccommodationSlider>
                    {/* projects card  */}
                    <div className="md:hidden">
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-3 pt-6'>
                            {
                                ourTopAccomodations?.data?.map(deals => <Accomadation
                                    key={deals.id}
                                    data={deals}
                                ></Accomadation>)
                            }


                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OurAccomodation