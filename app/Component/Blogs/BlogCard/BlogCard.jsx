import { FaArrowRight } from "react-icons/fa6";
import { FaRegUser } from "react-icons/fa";
import { CiCalendar } from "react-icons/ci";
import Link from 'next/link';
import Image from "next/image";

const BlogCard = ({blog}) => {
  return (
      <div className="blog bg-white p-2 rounded-md shadow-md">
          <div className="topll flex items-center gap-3 p-2 bg-[#EAFBFB] rounded-t-md">
              <p className='flex items-center gap-2 text-xs font-semibold'><span className='bg-white h-6 w-6 rounded-full flex items-center justify-center'><FaRegUser /></span> <span className=''>{"Author Name"}</span></p>
              <p className='flex items-center gap-2 text-xs font-semibold'><span className='bg-white h-6 w-6 rounded-full flex items-center justify-center'><CiCalendar /></span> <span className=''>
                  {/* {item.createdAt} */}
                  {/* <TimeAgo
                      datetime={item.createdAt}
                      locale='vi'
                  /> */}
              </span></p>
          </div>
          <div className="p-4">
              <h4 className='mb-2 text-[#204F5E]'>{blog.title.slice(0, 50)}</h4>
              <p className='text-xs '>{blog?.description.slice(0, 100)}</p>
              <div className="bottom_border border-t mt-2 pt-2">
                  <Link href={"/blog/title-here"}> <p className='flex items-center gap-3 text-sm font-semibold'>
                      <span>Read more</span>
                      <span><FaArrowRight /></span>
                  </p></Link>
              </div>
          </div>
      </div>
  )
}

export default BlogCard