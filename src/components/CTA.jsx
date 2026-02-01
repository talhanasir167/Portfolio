const CTA = () => {
  const texts = ["Work with Us - Lets Chat"]
  const repeatedTexts = [...texts, ...texts, ...texts, ...texts, ...texts, ...texts]

  return (
    <section className="py-16 px-6 lg:px-12 bg-transparent hover:bg-white border-y border-transparent hover:border-black/10 overflow-hidden transition-colors duration-1000 group">
      <div className="max-w-[1920px] mx-auto">
        <a 
          href="#contact"
          className="block"
        >
          <div className="overflow-hidden">
            <div className="flex gap-12 animate-scroll-fast">
              {repeatedTexts.map((text, i) => (
                <div key={i} className="flex-shrink-0 flex items-center gap-12">
                  <span className="text-7xl md:text-9xl lg:text-[11rem] xl:text-[16rem] font-bold text-white group-hover:text-black whitespace-nowrap uppercase tracking-wide transition-colors duration-300">
                    {text}
                  </span>
                  <span className="inline-block w-2 h-20 md:h-24 bg-[#00f0a0] flex-shrink-0"></span>
                </div>
              ))}
            </div>
          </div>
        </a>
      </div>
    </section>
  )
}

export default CTA
