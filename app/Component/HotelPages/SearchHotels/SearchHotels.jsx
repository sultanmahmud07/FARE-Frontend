// "use client"
import CheckAvailibilityBox from '@/app/Component/Shared/CheckAvailibilityBox/CheckAvailibilityBox'
import HotelListBox from './HotelListBox/HotelListBox';
import getSearchHotels from '@/app/lib/getSearchHotels';

const SearchHotels  = async ({ searchParams, }) => {
 const searchHotels = await getSearchHotels(searchParams)
    // console.log("my hotel", searchHotels)
    return (
        <div id='search_hotel' className='pt-10 md:pt-20'>
            <div className="main_container">
                <CheckAvailibilityBox></CheckAvailibilityBox>
                <HotelListBox searchHotels={searchHotels}></HotelListBox>
                {/* {
                    loading
                        ?
                        <div className='mt-40 text-center'>Loading...</div>
                        :
                        <HotelListBox searchHotels={data}></HotelListBox>
                } */}
            </div>
        </div>
    )
}

export default SearchHotels