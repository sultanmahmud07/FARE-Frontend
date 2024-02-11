import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/app/Component/Shared/Navbar/Navbar'
import Footer from '@/app/Component/Shared/Footer/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'FARE',
  description: '',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar></Navbar>
        {children}
        <Footer></Footer>
      </body>
    </html>
  )
}
