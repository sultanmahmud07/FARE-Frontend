import BlogCard from "../BlogCard/BlogCard"

const ShowBlogs = () => {
      const blogs = [
            {
                  id: 1,
                  title: "Ultimate Guide to Traveling When You Have No Money",
                  description: "Accusantium doloremque laudantium, totam rem aperiam beatae vitae dicta sunt, explicabo"
            },
            {
                  id: 1,
                  title: "Ultimate Guide to Traveling When You Have No Money",
                  description: "Accusantium doloremque laudantium, totam rem aperiam beatae vitae dicta sunt, explicabo"
            },
            {
                  id: 1,
                  title: "Ultimate Guide to Traveling When You Have No Money",
                  description: "Accusantium doloremque laudantium, totam rem aperiam beatae vitae dicta sunt, explicabo"
            },
            {
                  id: 1,
                  title: "Ultimate Guide to Traveling When You Have No Money",
                  description: "Accusantium doloremque laudantium, totam rem aperiam beatae vitae dicta sunt, explicabo"
            },
      ]
      return (
            <div className="py-5 md:py-10">
                  <div className="main_container">
                        <div className='grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6'>
                              {
                                    blogs.map((blog, i) => {
                                          return (
                                                <BlogCard
                                                      key={i}
                                                      blog={blog}
                                                ></BlogCard>
                                          )
                                    })
                              }
                        </div>
                  </div>
            </div>
      )
}

export default ShowBlogs