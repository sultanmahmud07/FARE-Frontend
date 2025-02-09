import BlogDetails from "@/app/Component/Blogs/BlogDetails/BlogDetails"

export const metadata = {
  title: "Blog Details | FARE - Online Booking System",
  description: "Fare blog",
};

export default async function page({searchParams, params}) {
  // const singleHotelData = await getSingleHotel(params.slag)

  return (
    <div className="pt-14">
      <BlogDetails
        slag={params.slag}
      ></BlogDetails>
    </div>
  )
}
