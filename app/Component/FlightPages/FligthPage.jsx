"use client"
import { useRouter } from 'next/navigation'
import { useEffect } from 'react';

const FlightPage = () => {
    const router = useRouter();
    useEffect(() => {
        router.push("https://www.unitedsaudglobal.com/flight");
    }, [router])
    return (
        <div className='pt-52  flex items-center justify-center'>
            <div className=''>
                <h1 className='text-2xl md:text-4xl text-gray-500 font-bold text-center'>C<div className="w-5  h-5  border-2 inline-block border-dashed rounded-full animate-spin border-primary"></div>ming S<div className="w-5  h-5  border-2 inline-block border-dashed rounded-full animate-spin border-primary"></div><div className="w-5  h-5  border-2 inline-block border-dashed rounded-full animate-spin border-primary"></div>n..</h1>
            </div>
        </div>
    )
}

export default FlightPage;
