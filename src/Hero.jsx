import React from 'react'
import HeroPhoto from './assets/Hero.png'
const Hero = () => {
  return (
    <div class='container mx-auto mt-12 flex flex-col md:flex-row'>
       <div class='md:w-1/2 text-center'>
            <p class='mt-6'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic, dicta pariatur libero labore sint iusto ratione sunt aliquid repudiandae culpa cumque sapiente error nesciunt voluptas optio necessitatibus ipsum. Eligendi, illum?</p>
            <button class='bg-blue-700 text-white px-6 py-2 rounded-full mt-6 font-medium '>Get Start</button>
        </div>
        <div class='md:w-1/2'>
            <img class='mx-auto' src={HeroPhoto} alt="HeroPic" />
        </div>
  </div>
  )
}

export default Hero
