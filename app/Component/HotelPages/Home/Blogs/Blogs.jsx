// "use client"
// import { useEffect, useState } from 'react'
import BlogsSlider from './BlogsSlider'
import getBlogs from '@/app/lib/getBlogs'

const Blogs = async () => {
    const blogsData = await getBlogs()
//     const [blogData, setBlogData] = useState([])
//     const fetchBlogData = async () => {
//         const blogsData = await getBlogs()
//         setBlogData(blogsData)
//     }
//  useEffect(() => {
//     fetchBlogData()
//  }, [])
    return (
        <div id='blogs' className={`pb-5 md:pb-10 lg:pb-16 ${blogsData?.data?.length > 0 ? "block" : "hidden"}`}>
            <div className="main_container">
                <div className=''>
                    <div className='text-center md:py-5'>
                        <h2 className='text-center text-4xl lg:text-4xl font-semibold pt-3 '>Our <span className='text-primary'>Blogs</span></h2>
                    </div>
                    <BlogsSlider data={blogsData}></BlogsSlider>
                </div>
            </div>
        </div>
    )
}

export default Blogs