import AuthProvider from '@/Context/AuthProvider'
import SignIn from '@/app/Component/Login/SignIn'

export const metadata = {
  title: "Login to Your Account | FARE - Online Hotel Booking in Bangladesh",
  description: "Login to your FARE account to manage your hotel bookings, view exclusive offers, and access personalized recommendations.",
};

const page = () => {
  return (
    <div>
       <SignIn></SignIn>
       {/* <AuthProvider>
       </AuthProvider> */}
    </div>
  )
}

export default page