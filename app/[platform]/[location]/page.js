import SearchHotelsForGoogle from '@/app/Component/HotelPages/SearchHotelsForGoogle/SearchHotelsForGoogle';

export async function generateMetadata({ params }) {
  const slag = (await params).slag
  
  return {
    title: `THE 10 BEST Hotels in Dhaka - FARE`,
    description: ``
  }
}

const page = async ({searchParams}) => {
  // const searchHotels = await getSearchHotels(searchParams)
  const searchHotels = null;
  // console.log("hotel search from page:",searchHotels)
  return (
    <div className='pt-14'>
      <SearchHotelsForGoogle
      props={searchParams}
       searchHotels={searchHotels}
      ></SearchHotelsForGoogle>
      </div>
  )
}

export default page