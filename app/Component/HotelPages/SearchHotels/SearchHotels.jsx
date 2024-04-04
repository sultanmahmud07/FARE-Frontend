"use client"
import CheckAvailibilityBox from '@/app/Component/Shared/CheckAvailibilityBox/CheckAvailibilityBox'

import HotelListBox from './HotelListBox/HotelListBox'
import useHotelSearch from '../../Hooks/useHotelSearch';

const SearchHotels = ({ props }) => {
    const { data, loading, error } = useHotelSearch(props);

    // if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error.message}</div>;

    // console.log("my hotel", data)
    return (
        <div id='search_hotel' className='pt-10 md:pt-20'>
            <div className="main_container">
                <CheckAvailibilityBox></CheckAvailibilityBox>
                {
                    loading
                        ?
                        <div className='mt-40 text-center'>Loading...</div>
                        :
                        <HotelListBox searchHotels={data}></HotelListBox>
                }
            </div>
        </div>
    )
}

export default SearchHotels