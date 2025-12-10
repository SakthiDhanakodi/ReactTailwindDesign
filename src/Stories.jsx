import React from 'react'
import DesignPhoto from './assets/Stories.jpg'
const Stories = () => {
  return (
    <div class='container mx-auto mt-12'>
      <div class='text-center'>
        <h1>Reacent Uplade</h1>
        <h1 class='text-5xl'>Featured Stories</h1>
      </div>
      <div class='grid grid-cols-1 md:grid-cols-3 gap-4 '>
        <div class='bg-gray-200 rounded-2xl text-center hover:shadow-3xl'>
            <img class='mt-4 w-full h-60' src={DesignPhoto} alt="Pic" />
            <h1 class='mt-4 text-2xl text-indigo-500'>Google Rating</h1>
            <p class='font-thin my-4'>Make it connect with every client Worldwise</p>
            <a class='text-indigo-500 font-bold hover:text-black' href='#'>Read more...</a>
        </div>
        <div class='bg-gray-200 rounded-2xl text-center hover:shadow-3xl'>
            <img class='mt-4 w-full h-60' src={DesignPhoto} alt="Pic" />
            <h1 class='mt-4 text-2xl text-indigo-500'>Communication</h1>
            <p class='font-thin my-4'>Best Communication for the business</p>
            <a class='text-indigo-500 font-bold hover:text-black' href='#'>Read more...</a>
            </div>
        <div class='bg-gray-200 rounded-2xl text-center hover:shadow-3xl'>
            <img class='mt-4 w-full h-60' src={DesignPhoto} alt="Pic" />
            <h1 class="mt-4 text-2xl text-indigo-500">Remote Working</h1>
            <p class='font-thin my-4'>Remort Connectyvity for Consistancy</p>
            <a class='text-indigo-500 font-bold hover:text-black' href='#'>Read more...</a>
            </div>
      </div>
    </div>
  )
}

export default Stories
