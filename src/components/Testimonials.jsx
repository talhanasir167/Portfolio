const Testimonials = () => {
  return (
    <section className="py-32 px-6 lg:px-12">
      <div className="max-w-[1920px] mx-auto">
        <div className="grid md:grid-cols-2 gap-20 items-center mb-32">
          {/* Testimonial Image */}
          <div className="flex justify-center">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden">
              <img 
                src="/685c378db426aeafc7287c19_team-5.avif"
                alt="Team Member"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.parentElement.style.background = 'rgba(255,255,255,0.1)'
                }}
              />
            </div>
          </div>

          {/* Testimonial Content */}
          <div>
            <p className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-10 leading-tight">
              "Working with LINE Studio was an exceptional experience from start to finish."
            </p>
            <div className="h-px bg-white/20 mb-12" />
            
            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-8">
              <div className="text-center">
                <h3 className="text-5xl md:text-6xl font-bold text-white mb-3">19</h3>
                <p className="text-white/70 text-sm font-medium">Featured work</p>
              </div>
              <div className="text-center">
                <h3 className="text-5xl md:text-6xl font-bold text-white mb-3">350+</h3>
                <p className="text-white/70 text-sm font-medium">Projected Completed</p>
              </div>
              <div className="text-center">
                <h3 className="text-5xl md:text-6xl font-bold text-white mb-3">39x</h3>
                <p className="text-white/70 text-sm font-medium">Awwwards Featured</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <p className="text-xl md:text-2xl lg:text-3xl text-white/80 max-w-4xl mx-auto mb-12 font-light">
            Our expertise is in designing visuals that effectively connect with the target audience.
          </p>
          <a 
            href="#contact" 
            className="inline-block px-10 py-5 bg-[#00f0a0] text-black font-semibold rounded-md hover:bg-[#00f0a0]/90 transition-all hover:scale-105 text-sm uppercase tracking-wide"
          >
            work with us
          </a>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
