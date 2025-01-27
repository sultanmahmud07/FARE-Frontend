import CarReantPage from '@/app/Component/CarReantPages/CarReantPage'
import Head from 'next/head';

export const metadata = {
  title: "Car Rental Services | Fare.com.bd - Explore Bangladesh with Ease",
  description: "Book reliable car rental services in Bangladesh with Fare. Enjoy convenient travel options for your business trips, vacations, or city tours.",
};

export default function CarReant() {
  return (
   <main>
     <Head>
        <title>Canonical Tag for Car Rental</title>
        <link
          rel="canonical"
          href="https://www.fare.com.bd/car-rental"
          key="canonical"
        />
      </Head>
    <CarReantPage></CarReantPage>
   </main>
  )
}
