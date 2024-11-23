
import Banner from './Home/Banner/Banner'
import ExclusiveDeals from './Home/ExclusiveDeals/ExclusiveDeals'
import ServiceShow from './Home/ServiceShow/ServicesShow'
import PopulerLocations from './Home/PopulerLocations/PopulerLocations'
import OurAccomodation from './Home/OutAccomodation/OutAccomodation'
import FAQ from './Home/FAQ/FAQ'
import Banner2 from './Home/Banner2/Banner'
import AboutUs from './Home/AboutUs/AboutUs'
import OurPurpose from './Home/OurPurpose/OurPurpose'
import Testimonial from './Home/Testimonial/Testimonial'
import Blogs from './Home/Blogs/Blogs'
import FareAds from './Home/Ads/Ads'

const HotelPage = () => {
  return (
    <div>
        <Banner></Banner>
        <FareAds></FareAds>
        <ExclusiveDeals></ExclusiveDeals>
        <ServiceShow></ServiceShow>
        <OurAccomodation></OurAccomodation>
        {/* <PopulerLocations></PopulerLocations> */}
        <Banner2></Banner2>
        <AboutUs></AboutUs>
        <OurPurpose></OurPurpose>
        <Testimonial></Testimonial>
        <Blogs></Blogs>
        <FAQ></FAQ>
    </div>
  )
}

export default HotelPage