import Image from 'next/image'


const Location = ({ data }) => {
  const { name, description, link, image } = data;
  return (
    <div className="ml-6 pt-5">
      <div className='location_card z-30 '>
        <div className="img w-full relative">
          <div className="location_border  w-full h-full absolute top-[-10px] left-[-10px]"></div>
          <Image
            src={image}
            alt="logo"
            width={600}
            height={900}
            className="w-full "
          />
        </div>
        <div className="p-3 ">
          <h3 className='text-[#204F5E] text-xl md:py-2 uppercase text-center'>{name}</h3>
          <p className='text-sm hidden md:block text-[#5A8695] text-center'>{description}</p>
        </div>
      </div>
    </div>
  )
}

export default Location