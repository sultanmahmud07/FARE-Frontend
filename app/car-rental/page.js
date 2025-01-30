import CarReantPage from '@/app/Component/CarReantPages/CarReantPage'
import Head from 'next/head';

export const metadata = {
  title: "Car Rental Services | Fare.com.bd - Explore Bangladesh with Ease",
  description: "Book reliable car rental services in Bangladesh with Fare. Enjoy convenient travel options for your business trips, vacations, or city tours.",
  alternates: {
    canonical: 'https://www.fare.com.bd/car-rental',
  },
};

export default function CarReant() {
  return (
   <main>
    <CarReantPage></CarReantPage>
   </main>
  )
}
