import AuthProvider from '@/Context/AuthProvider'
import EmailVerify from '../Component/Shared/EmailVerify/EmailVerify'

const page = () => {
  return (
    <div>
       <EmailVerify></EmailVerify>
       {/* <AuthProvider>
       </AuthProvider> */}
    </div>
  )
}

export default page