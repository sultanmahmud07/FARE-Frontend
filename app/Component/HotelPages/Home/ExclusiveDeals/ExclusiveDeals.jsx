import getExclusiveDeals from '@/app/lib/getExclusiveDeals';
import Card from './Card/Card';
import img1 from "@@/assets/home-img/exclusive-offer/1.jpg"
import img2 from "@@/assets/home-img/exclusive-offer/2.jpg"
import img3 from "@@/assets/home-img/exclusive-offer/3.jpg"
import img4 from "@@/assets/home-img/exclusive-offer/4.jpg"

const ExclusiveDeals = async () => {
    const exclusiveDealsData = await getExclusiveDeals()
    // console.log("Exclusive deals:", exclusiveDealsData.data)
    const exclusiveDeals = [
        {
            id: 1,
            title: "Deluxe Double Room",
            des: "A luxurious accomodation for two person in the banani diplomatic zone",
            image: img1,
            price: 4500,
            hotel: "ASIA PACIFIC HOTEL",
            link: "/asia_pacific_hotel"
        },
        {
            id: 2,
            title: "Superior King",
            des: "A luxurious accomodation for two person in the banani diplomatic zone",
            image: img2,
            price: 4504,
            hotel: "STUDIO23",
            link: "/studio23"
        },
        // {
        //     id: 3,
        //     title: "Deluxe Double Room",
        //     des: "A luxurious accomodation for two person in the banani diplomatic zone",
        //     image: img3,
        //     price: 7182,
        //     hotel: " AFTER HOURS RESIDENCE",
        //     link: "/after_hours_residence"
        // },
        {
            id: 4,
            title: "Deluxe Room",
            des: "A luxurious accomodation for two person in the banani diplomatic zone",
            image: img4,
            price:  7200,
            hotel: "UNIQUE REGENCY HOTEL",
            link: "/unique_regency_hotel"
        },
        // {
        //     id: 5,
        //     title: "Premium deluxe",
        //     des: "A luxurious accomodation for two person in the banani diplomatic zone",
        //     img: img5,
        //     price: 6594,
        //     hotel: " AFTER HOURS RESIDENCE",
        //     link: "/"
        // },
        // {
        //     id: 6,
        //     title: "Premium deluxe",
        //     des: "A luxurious accomodation for two person in the banani diplomatic zone",
        //     img: img6,
        //     price: 6594,
        //     hotel: " AFTER HOURS RESIDENCE",
        //     link: "/"
        // },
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

                {/* projects card  */}

                <div className='grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-5 pt-6'>
                    {
                       exclusiveDeals?.map(deals => <Card
                            key={deals._id}
                            deals={deals}
                        ></Card>)
                    }


                </div>
            </div>
        </div>
    </div>
    );
};

export default ExclusiveDeals;