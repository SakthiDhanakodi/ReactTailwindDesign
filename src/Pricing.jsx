import React from 'react'
import checkedPhoto from './assets/checked-com.svg'
import MinusPhoto from './assets/minus.svg'
const Pricing = () => {
  return (
    <div class='container mx-auto mt-6 '>
      <div class='text-center'>
        <h1 class='font-bold text-green-500 text-3xl'>Pricing</h1>
        <p class='text-2xl' >offers Multipe packages for monthly and yearly subscription</p>
        <p class='text-2xl'>Featured Plans are here</p>
      </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10 place-items-center">
  
  {/* CARD 1 */}
  <div className="relative bg-gray-200 rounded-2xl hover:shadow-2xl text-center p-6 w-full max-w-xs">
    <h1 className='font-bold text-5xl'>$99</h1>
    <h2 className='text-green-500 mb-3 font-bold'>Basic</h2>
    <p>All the basic features included </p>

    <ul className='mt-4 mb-8 space-y-3 text-left'>
      <li className="flex items-center gap-2">
        <img className='h-6 w-6' src={checkedPhoto} />
        Core Business System
      </li>
      <li className="flex items-center gap-2">
        <img className='h-6 w-6' src={checkedPhoto} />
        Core Business System
      </li>
      <li className="flex items-center gap-2">
        <img className='h-6 w-6' src={MinusPhoto} />
        Customized Features
      </li>
      <li className="flex items-center gap-2">
        <img className='h-6 w-6' src={MinusPhoto} />
        Dual Infrastructure
      </li>
    </ul>
    <button class=' absolute bottom-0 transform translate-y-5 -translate-x-16 bg-blue-700 text-white px-6 py-2 rounded-full mt-6 font-medium '>Get Start</button>
  </div>

  {/* CARD 2 */}
  <div className=" relative border-4 border-indigo-500 border-dashed bg-gray-200 rounded-2xl hover:shadow-2xl text-center p-6 w-full max-w-xs">
    <h1 className='font-bold text-5xl'>$199</h1>
    <h2 className='text-green-500 mb-3 font-bold'>Advanced</h2>
    <p>All the basic features included </p>

    <ul className='mt-4 space-y-3 text-left'>
      <li className="flex items-center gap-2">
        <img className='h-6 w-6' src={checkedPhoto} />
        Core Business System
      </li>
      <li className="flex items-center gap-2">
        <img className='h-6 w-6' src={checkedPhoto} />
        Core Business System
      </li>
      <li className="flex items-center gap-2">
        <img className='h-6 w-6' src={checkedPhoto} />
        Customized Features
      </li>
      <li className="flex items-center gap-2">
        <img className='h-6 w-6' src={MinusPhoto} />
        Dual Infrastructure
      </li>
    </ul>
    <button class=' absolute bottom-0 transform translate-y-5 -translate-x-16 bg-blue-700 text-white px-6 py-2 rounded-full mt-6 font-medium '>Get Start</button>
  </div>

  {/* CARD 3 */}
  <div className="relative bg-gray-200 rounded-2xl hover:shadow-2xl text-center p-6 w-full max-w-xs">
    <h1 className='font-bold text-5xl'>$299</h1>
    <h2 className='text-green-500 mb-3 font-bold'>Business</h2>
    <p>All the basic features included </p>

    <ul className='mt-4 space-y-3 text-left'>
      <li className="flex items-center gap-2">
        <img className='h-6 w-6' src={checkedPhoto} />
        Core Business System
      </li>
      <li className="flex items-center gap-2">
        <img className='h-6 w-6' src={checkedPhoto} />
        Core Business System
      </li>
      <li className="flex items-center gap-2">
        <img className='h-6 w-6' src={checkedPhoto} />
        Customized Features
      </li>
      <li className="flex items-center gap-2">
        <img className='h-6 w-6' src={checkedPhoto} />
        Dual Infrastructure
      </li>
    </ul>
    <button class=' absolute bottom-0 transform translate-y-5 -translate-x-16 bg-blue-700 text-white px-6 py-2 rounded-full mt-6 font-medium '>Get Start</button>
  </div>
  </div>
</div>
  )
}

export default Pricing
