
import Accomadation from './Accomadation'
import getTopHotels from '@/app/lib/getTopHotels'

const OurAccomodation = async () => {
    const ourTopAccomodations = await getTopHotels()
    // console.log("Top Hotels:", ourTopAccomodations?.data)

    return (
        <div id='our_accodation' className='py-5 md:py-10 lg:py-16 '>
            <div className="main_container">
                <div className=''>
                    <div className='text-center md:py-5 md:mb-5'>
                        <h2 className='text-center text-4xl lg:text-4xl font-semibold pt-3 '>Our Best <span className='text-primary'>Accommodations</span></h2>
                    </div>

                    {/* projects card  */}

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
    )
}

export default OurAccomodation