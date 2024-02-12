import CheckAvailibilityBox from '@/app/Component/Shared/CheckAvailibilityBox/CheckAvailibilityBox'

import HotelListBox from './HotelListBox/HotelListBox'

const SearchHotels = ({searchHotels}) => {
    // console.log("my hotel",searchHotels)
    return (
        <div id='search_hotel' className='pt-10 md:pt-20'>
            <div className="main_container">
                <CheckAvailibilityBox></CheckAvailibilityBox>
                <HotelListBox searchHotels={searchHotels}></HotelListBox>
            </div>
        </div>
    )
}

export default SearchHotels