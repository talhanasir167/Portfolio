const techStack = [
  { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
  { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'Ruby on Rails', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rails/rails-original-wordmark.svg' },
  { name: 'AWS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
  { name: 'Kubernetes', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
  { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
  { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
  { name: 'GraphQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg' },
  { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg' },
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'Vue.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg' },
]

const About = () => {
  return (
    <section id="about" className="py-32 px-6 lg:px-12">
      <div className="max-w-[1920px] mx-auto">
        <div className="text-center max-w-4xl mx-auto mb-24">
          <p className="text-xl md:text-2xl lg:text-3xl text-white/80 leading-relaxed font-light">
            Line Studio® is a versatile creative studio specializing in Branding, Web Design, and Development. 
            We empower clients to elevate their brands, expand their reach, and distinguish themselves in their 
            industry through impactful solutions and innovative design.
          </p>
          <div className="mt-12">
            <a 
              href="#contact" 
              className="inline-block px-10 py-5 bg-[#00f0a0] text-black font-semibold rounded-md hover:bg-[#00f0a0]/90 transition-all hover:scale-105 text-sm uppercase tracking-wide"
            >
              About us
            </a>
          </div>
        </div>

        {/* Tech Stack Logo Grid - Infinite Scroll */}
        <div className="mt-32 overflow-hidden">
          <div className="flex gap-12 animate-scroll">
            {[...techStack, ...techStack].map((tech, i) => (
              <div 
                key={`${tech.name}-${i}`} 
                className="flex-shrink-0 w-32 h-32 md:w-40 md:h-40 flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100 group"
                title={tech.name}
              >
                <img 
                  src={tech.icon}
                  alt={tech.name}
                  className="w-full h-full object-contain filter brightness-0 invert group-hover:brightness-100 group-hover:invert-0 transition-all duration-300"
                  onError={(e) => {
                    // Fallback to text if image fails to load
                    e.target.style.display = 'none'
                    const fallback = document.createElement('div')
                    fallback.className = 'text-white/60 text-xs text-center font-medium'
                    fallback.textContent = tech.name
                    e.target.parentElement.appendChild(fallback)
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
