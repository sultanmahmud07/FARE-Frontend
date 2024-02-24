import getExclusiveDeals from '@/app/lib/getExclusiveDeals';
import Card from './Card/Card';

const ExclusiveDeals = async () => {
    const exclusiveDealsData = await getExclusiveDeals()
    // console.log("Exclusive deals:", exclusiveDealsData.data)

    return (
      <>
      {
        exclusiveDealsData?.data.length > 0 ?
        <div id='exclusive_deals' className='mt-10 md:pb-8'>
        <div className="main_container">
            <div className=''>
                <div className='text-center'>
                    <h2 className='text-center text-4xl lg:text-4xl font-semibold pt-3 '>Exclusive<span className='text-primary'> Deals</span></h2>
                </div>

                {/* projects card  */}

                <div className='grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-5 pt-6'>
                    {
                        exclusiveDealsData?.data?.map(deals => <Card
                            key={deals._id}
                            deals={deals}
                        ></Card>)
                    }


                </div>
            </div>
        </div>
    </div>
    : null
      }
      </>
    );
};

export default ExclusiveDeals;