import AuthProvider from '@/Context/AuthProvider'
import SignIn from '@/app/Component/Login/SignIn'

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