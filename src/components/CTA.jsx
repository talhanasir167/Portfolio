const CTA = () => {
  const texts = ["Work with us", "Let's Chat"]
  const repeatedTexts = [...texts, ...texts, ...texts, ...texts]

  return (
    <section className="py-16 px-6 lg:px-12 bg-black border-y border-white/5 overflow-hidden">
      <div className="max-w-[1920px] mx-auto">
        <a 
          href="#contact"
          className="block group"
        >
          <div className="flex items-center gap-6 text-5xl md:text-7xl lg:text-8xl font-bold text-white whitespace-nowrap">
            {repeatedTexts.map((text, i) => (
              <div key={i} className="flex items-center gap-6">
                <span className="inline-block group-hover:translate-x-[-100%] transition-transform duration-700 ease-in-out">
                  {text}
                </span>
                {i < repeatedTexts.length - 1 && (
                  <span className="inline-block w-1 h-16 bg-[#00f0a0]"></span>
                )}
              </div>
            ))}
          </div>
        </a>
      </div>
    </section>
  )
}

export default CTA
