import React from 'react'
import SearchHotelsForGoogle from '../Component/HotelPages/SearchHotelsForGoogle/SearchHotelsForGoogle'
import getSearchHotels from '../lib/getSearchHotels'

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