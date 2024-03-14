import CheckAvailibilityBox from '@/app/Component/Shared/CheckAvailibilityBox/CheckAvailibilityBox'


const Banner = () => {
  return (
    <div id='banner_section' className='pt-16'>
      <div className="main_container">
        <div className="flex flex-col items-center justify-center w-full ">
          <div className="w-full text-white flex flex-col items-center mt-16 md:mt-60 mb-5 uppercase font-normal">
            <h3 className='text-sm md:text-lg font-normal tracking-[14px] text-white'>DISCOVER WHERE TO STAY NEXT</h3>
            <h1 className='text-xl md:text-3xl my-2 md:mb-6 font-semibold text-white'>Search for the best deals on hotels, resorts, and much more...</h1>
          </div>
          <CheckAvailibilityBox></CheckAvailibilityBox>
        </div>
      </div>
    </div>
  )
}

export default Banner