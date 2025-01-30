import FlightPage from "@/app/Component/FlightPages/FligthPage";


export const metadata = {
  title: "Flight Booking in Bangladesh | Fare.com.bd - Book Your Next Trip",
  description: " Book domestic and international flights online with Fare.com.bd. Enjoy hassle-free booking and great deals for your travel needs.",
  alternates: {
    canonical: 'https://www.fare.com.bd/flight',
  },
};

export default function Flight() {
  return (
   <main>
    <FlightPage></FlightPage>
   </main>
  )
}
