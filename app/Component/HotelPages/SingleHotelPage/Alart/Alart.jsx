import Link from "next/link"



const Alart = () => {
    return (
      <div className=" hidden md:block">
        <div className="p-4 my-3 md:my-4 md:px-10 flex items-center justify-between bg-[#191E3B] text-white">
      {/* <p className="text-white">Confirm dates, room type, and price. Provide personal info. Receive a confirmation. Check cancellation policy. Enjoy your stay!</p> */}
      <p className="text-white text-sm">Click to know more about the fare.com.bd</p>
     <Link href={"/about-us"}> <button type="button" className=" text-sm">Learn More</button></Link>
      </div>
      </div>
    )
  }
  
  export default Alart