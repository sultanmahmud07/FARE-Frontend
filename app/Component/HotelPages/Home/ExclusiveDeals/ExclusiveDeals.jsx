import getExclusiveDeals from '@/app/lib/getExclusiveDeals';
import Card from './Card/Card';
import asiaPacific from "@@/assets/home-img/exclusive-offer/1.jpg"
import studio23 from "@@/assets/home-img/exclusive-offer/2.jpg"
import afterHours from "@@/assets/home-img/exclusive-offer/3.jpg"
import unicqRegency from "@@/assets/home-img/exclusive-offer/4.jpg"
import grandVistana from "@@/assets/home-img/exclusive-offer/Grand-Vistana-1.jpg"
import seaUttara from "@@/assets/home-img/exclusive-offer/Hotel-Sea-Uttara-1.jpg"
import ExclusiveDealsSlider from './ExclusiveDealsSlider';

const ExclusiveDeals = async () => {
    // const exclusiveDealsData = await getExclusiveDeals()
    // console.log("Exclusive deals:", exclusiveDealsData.data)
    const exclusiveDeals = [
        {
            id: 1,
            title: "Deluxe Double Room",
            des: "A luxurious accomodation for two person in the banani diplomatic zone",
            image: asiaPacific,
            price: 4500,
            hotel: "ASIA PACIFIC HOTEL",
            link: "/asia_pacific_hotel"
        },
        {
            id: 2,
            title: "Superior King",
            des: "A luxurious accomodation for two person in the banani diplomatic zone",
            image: studio23,
            price: 4504,
            hotel: "STUDIO23",
            link: "/studio23"
        },
        {
            id: 3,
            title: "Deluxe Room",
            des: "A luxurious accomodation for two person in the banani diplomatic zone",
            image: unicqRegency,
            price: 7200,
            hotel: "UNIQUE REGENCY HOTEL",
            link: "/unique_regency_hotel"
        },
        {
            id: 4,
            title: "Premier Double King",
            des: "A luxurious accomodation for two person in the banani diplomatic zone",
            image: seaUttara,
            price: 3299,
            hotel: "Hotel Sea Uttara",
            link: "/hotel_sea_uttara"
        },
        {
            id: 5,
            title: "Deluxe Room",
            des: "A luxurious accomodation for two person in the banani diplomatic zone",
            image: grandVistana,
            price: 7149,
            hotel: "Grand Vistana",
            link: "/grand_vistana"
        }
    ]

    return (
        //   <>
        //   {
        //     exclusiveDealsData?.data.length > 0 ?
        //     <div id='exclusive_deals' className='mt-10 md:pb-8'>
        //     <div className="main_container">
        //         <div className=''>
        //             <div className='text-center'>
        //                 <h2 className='text-center text-4xl lg:text-4xl font-semibold pt-3 '>Exclusive<span className='text-primary'> Deals</span></h2>
        //             </div>

        //             {/* projects card  */}

        //             <div className='grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-5 pt-6'>
        //                 {
        //                     exclusiveDealsData?.data?.map(deals => <Card
        //                         key={deals._id}
        //                         deals={deals}
        //                     ></Card>)
        //                 }


        //             </div>
        //         </div>
        //     </div>
        // </div>
        // : null
        //   }
        //   </>
        <div id='exclusive_deals' className='mt-10 md:pb-8'>
            <div className="main_container">
                <div className=''>
                    <div className='text-center'>
                        <h2 className='text-center text-2xl lg:text-3xl font-semibold md:pt-3 '>Exclusive<span className='text-primary'> Deals</span></h2>
                    </div>
                    <div className='md:hidden grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-5 pt-6'>
                        {
                            exclusiveDeals?.map((deals, i) => {
                                return (
                                    <Card
                                        key={i}
                                        deals={deals}
                                    ></Card>
                                )
                            })
                        }
                    </div>
                    <ExclusiveDealsSlider data={exclusiveDeals}></ExclusiveDealsSlider>
                </div>
            </div>
        </div>
    );
};

export default ExclusiveDeals;