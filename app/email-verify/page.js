import AuthProvider from '@/Context/AuthProvider'
import EmailVerify from '../Component/Shared/EmailVerify/EmailVerify'

const page = () => {
  return (
    <div>
       <AuthProvider>
       <EmailVerify></EmailVerify>
       </AuthProvider>
    </div>
  )
}

export default page