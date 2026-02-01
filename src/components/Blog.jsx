const blogPosts = [
  {
    id: 1,
    title: 'Building an Online Community',
    date: 'October 8, 2023',
    readTime: '5 min read',
    image: '685c378db426aeafc7287ac4_blog-3.avif'
  },
  {
    id: 2,
    title: 'Content Marketing Strategies',
    date: 'October 6, 2023',
    readTime: '3 min read',
    image: '685c378db426aeafc7287b0b_service-2-big.avif'
  },
  {
    id: 3,
    title: 'Social Media Marketing Tips',
    date: 'October 4, 2023',
    readTime: '5 min read',
    image: '685c378db426aeafc7287b64_blog-6.avif'
  }
]

const Blog = () => {
  return (
    <section className="py-32 px-6 lg:px-12">
      <div className="max-w-[1920px] mx-auto">
        {/* Section Title */}
        <div className="mb-24">
          <h2 className="text-7xl md:text-9xl lg:text-[12rem] xl:text-[14rem] font-bold text-white leading-[0.9] tracking-tight mb-6">
            Straight
          </h2>
          <div className="flex items-center gap-8 mb-6">
            <h2 className="text-7xl md:text-9xl lg:text-[12rem] xl:text-[14rem] font-bold text-white leading-[0.9] tracking-tight">
              to the
            </h2>
            <div className="w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 rounded-lg overflow-hidden flex-shrink-0">
              <img 
                src="/685c378db426aeafc7287bf2_work-6-big.avif"
                alt="Blog"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.parentElement.style.background = 'rgba(255,255,255,0.1)'
                }}
              />
            </div>
          </div>
          <h2 className="text-7xl md:text-9xl lg:text-[12rem] xl:text-[14rem] font-bold text-white leading-[0.9] tracking-tight">
            bold ideas
          </h2>
        </div>

        {/* Description */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <p className="text-xl md:text-2xl lg:text-3xl text-white/80 mb-12 font-light">
            Discover the latest tips and insights to keep you ahead of the curve.
          </p>
          <a 
            href="#blog"
            className="inline-block px-10 py-5 bg-[#00f0a0] text-black font-semibold rounded-md hover:bg-[#00f0a0]/90 transition-all hover:scale-105 text-sm uppercase tracking-wide"
          >
            view all
          </a>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <a
              key={post.id}
              href={`#post-${post.id}`}
              className="group relative overflow-hidden rounded-lg cursor-pointer"
            >
              <div className="relative h-[450px]">
                <img 
                  src={`/${post.image}`}
                  alt={post.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.parentElement.style.background = '#1a1a1a'
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="flex items-center gap-4 text-white/70 text-sm mb-4 font-medium">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight">
                    {post.title}
                  </h3>
                </div>

                {/* Arrow Icon */}
                <div className="absolute top-6 right-6 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-[#00f0a0] transition-all group-hover:scale-110">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17l9.2-9.2M17 17V7M17 7H7" />
                  </svg>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Blog
