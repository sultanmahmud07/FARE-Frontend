import AuthProvider from "@/Context/AuthProvider"
import AboutProperty from "./AboutProperty/AboutProperty"
import Alart from "./Alart/Alart"
import HotelDetails from "./HotelDetails/HotelDetails"
import HotelImages from "./HotelImages/HetelImages"
import HotelManuBar from "./HotelManuBar/HotelManuBar"
import ImportentInfo from "./ImportentInfo/ImportentInfo"
import PropertyAccessibility from "./PropertyAccessibility/PropertyAccessibility"
import PropertyAminities from "./PropertyAminities/PropertyAminities"
import PropertyFAQ from "./PropertyFAQ/PropertyFAQ"
import PropertyPolicy from "./PropertyPolicy/PropertyPolicy"
import SelectHotelRooms from "./SelectHotelRooms/SelectHotelRooms"

const SingleHotelPage = ({ slag, singleHotelData, singleHotelRooms, hotelPolicy, hotelAccessibility, impotentInfo }) => {
    // console.log("hotelRooms:", singleHotelRooms)

    return (
        <div id="single_hotel_page" className="pt-7 md:pt-10">
            <div className="main_container">
                <HotelImages singleHotelData={singleHotelData}></HotelImages>
                <HotelManuBar></HotelManuBar>
                <HotelDetails singleHotelData={singleHotelData}></HotelDetails>
                <Alart></Alart>
                <SelectHotelRooms slag={slag} hotelId={singleHotelData.data._id} singleHotelRooms={singleHotelRooms}></SelectHotelRooms>
                {/* <AuthProvider> 
                </AuthProvider> */}
                <AboutProperty singleHotelData={singleHotelData}></AboutProperty>
                <PropertyAminities singleHotelData={singleHotelData}></PropertyAminities>
                <PropertyAccessibility hotelAccessibility={hotelAccessibility}></PropertyAccessibility>
                <PropertyPolicy hotelPolicy={hotelPolicy}></PropertyPolicy>
                <ImportentInfo impotentInfo={impotentInfo}></ImportentInfo>
                <PropertyFAQ singleHotelData={singleHotelData}></PropertyFAQ>
            </div>
        </div>
    )
}

export default SingleHotelPage