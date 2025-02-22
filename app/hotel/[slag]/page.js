import SingleHotelPage from "@/app/Component/HotelPages/SingleHotelPage/SingleHotelPage"
import getHotelAccessibility from "@/app/lib/getHotelAccessibility"
import getHotelPolicy from "@/app/lib/getHotelPolicy"
import getImpotentInfo from "@/app/lib/getImpotentInfo"
import getSingleHotel from "@/app/lib/getSingleHotel"
import getSingleHotelRooms from "@/app/lib/getSingleHotelRooms"

export async function generateMetadata({ params }, parent) {
  const slag = (await params).slag
  const hotel = await getSingleHotel(slag)
  
  return {
    title: `${hotel?.data?.name} | FARE`,
    description: hotel?.data?.description,
    // url: `https://www.fare.com.bd/hotel/${hotel?.data?.slag}`
  }
}

export default async function page({searchParams, params}) {
  const singleHotelData = await getSingleHotel(params.slag)
  const singleHotelRooms = await getSingleHotelRooms({hotelId:singleHotelData.data._id, searchParams})
  const hotelPolicy = await getHotelPolicy(singleHotelData.data._id)
  const hotelAccessibility = await getHotelAccessibility(singleHotelData.data._id)
  const impotentInfo = await getImpotentInfo(singleHotelData.data._id)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: singleHotelData?.data?.name,
    image: singleHotelData?.data?.logo,
    description: singleHotelData?.data?.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: singleHotelData?.data?.address?.street || "",
      addressLocality: singleHotelData?.data?.address?.city || "",
      postalCode: singleHotelData?.data?.address?.zip || "",
      addressCountry: singleHotelData?.data?.address?.country || "BD",
    },
  }
  return (
    <div className="pt-14">
       <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SingleHotelPage
        slag={params.slag}
        singleHotelData={singleHotelData}
        singleHotelRooms={singleHotelRooms}
        hotelPolicy={hotelPolicy}
        hotelAccessibility={hotelAccessibility}
        impotentInfo={impotentInfo}
      ></SingleHotelPage>
    </div>
  )
}
