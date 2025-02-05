import HotelListBox from '../SearchHotels/HotelListBox/HotelListBox';
import DefaultDataBox from './DefaultDataBox/DefaultDataBox';

const SearchHotelsForGoogle = ({ props, searchHotels }) => {

    // console.log("my hotel", searchHotels)
    return (
        <div id='search_hotel' className='pt-10 md:pt-20'>
            <div className="main_container">
                <DefaultDataBox></DefaultDataBox>
                <HotelListBox searchHotels={searchHotels}></HotelListBox>
               
            </div>
        </div>
    )
}

export default SearchHotelsForGoogle