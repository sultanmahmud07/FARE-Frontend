import AuthProvider from '@/Context/AuthProvider'
import SignIn from '@/app/Component/Login/SignIn'

const page = () => {
  return (
    <div>
       <AuthProvider>
       <SignIn></SignIn>
       </AuthProvider>
    </div>
  )
}

export default page