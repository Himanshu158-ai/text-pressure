import React, { useRef } from 'react'
import TextPressure from './components/textPressure'

const App = () => {
  const navRef = useRef(null);

  return (
    <section className='h-screen w-full bg-[#080807]'>
      <nav ref={navRef} className='relative h-15 flex justify-between items-start md:items-center px-3 md:px-10 pt-5 md:pt-2'>
        <div className="text-[#D1D1C7] text-sm md:text-[1rem] font-medium tracking-wide w-[11rem] md:w-[20rem]">
          Full Stack Developer / MERN
        </div>

        {/* Desktop Menu */}
        <div className="flex space-x-4 md:flex-row flex-col">
          <a href="#capabilities" className="group relative overflow-hidden h-6 cursor-pointer"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("capabilities");
            }}
          >
            <span className="flex flex-col text-[#D1D1C7] md:text-md text-sm font-medium tracking-wide transition-transform duration-500 ease-out group-hover:-translate-y-6">
              <span>Capabilities</span>
              <span>Capabilities</span>
            </span>
          </a>

          <a href="#works" className="group relative overflow-hidden h-6 cursor-pointer"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("works", 2);
            }}
          >
            <span className="flex flex-col text-[#D1D1C7] md:text-md text-sm font-medium tracking-wide transition-transform duration-500 ease-out group-hover:-translate-y-6">
              <span>Works</span>
              <span>Works</span>
            </span>
          </a>

          <a href="#about" className="group relative overflow-hidden h-6 cursor-pointer"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("about", 3);
            }}
          >
            <span className="flex flex-col text-[#D1D1C7] md:text-md text-sm font-medium tracking-wide transition-transform duration-500 ease-out group-hover:-translate-y-6">
              <span>About</span>
              <span>About</span>
            </span>
          </a>

          <a href="mailto:himanshu.mern@gmail.com?subject=We%27d%20Like%20to%20Hire%20You" className="group relative overflow-hidden h-6 cursor-pointer"
          >
            <span className="flex flex-col text-[#D1D1C7] md:text-md text-sm font-medium tracking-wide transition-transform duration-500 ease-out group-hover:-translate-y-6">
              <span>HireMe</span>
              <span>HireMe</span>
            </span>
          </a>
        </div>
      </nav>
      <div className='h-[250px] w-full'>
        <TextPressure
          text="Himanshu"
          flex
          alpha={false}
          stroke={false}
          width
          weight
          italic
          textColor="#ffffff"
          strokeColor="#5227FF"
          minFontSize={36}
        />
      </div>
    </section>
  )
}

export default App