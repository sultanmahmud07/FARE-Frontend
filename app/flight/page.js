import FlightPage from "@/app/Component/FlightPages/FligthPage";
import Head from "next/head";


export const metadata = {
  title: "Flight Booking in Bangladesh | Fare.com.bd - Book Your Next Trip",
  description: " Book domestic and international flights online with Fare.com.bd. Enjoy hassle-free booking and great deals for your travel needs.",
};

export default function Flight() {
  return (
   <main>
      <Head>
        <title>Canonical Tag Example</title>
        <link
          rel="canonical"
          href="https://www.fare.com.bd/car-rental"
          key="canonical"
        />
      </Head>
    <FlightPage></FlightPage>
   </main>
  )
}
