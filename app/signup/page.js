import SignUp from '@/app/Component/SignUp/SignUp'


export const metadata = {
  title: "Create an Account | Fare.com.bd - Online Hotel Booking in Bangladesh",
  description: "Sign up on Fare.com.bd to book hotels online in Bangladesh. Create your free account today and enjoy exclusive offers on hotel bookings.",
};

const page = () => {
  return (
    <div className='pt-10'>
        <SignUp></SignUp>
    </div>
  )
}

export default page