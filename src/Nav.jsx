// import React from 'react'
// import ProfilePhoto from './assets/profile.png'
// import menuBarPhoto from './assets/menu.svg'
// const Nav = () => {
//   return (
//     <div class='container mx-auto bg-green-200 px-1'>
//           <nav class='flex justify-between items-center'>
//               <div class='h-14 w-16'>
//                   <a href='#'><img class='rounded-full h-14' src={ProfilePhoto} alt="pic"/></a>
//               </div>
//                 <ul class='md:hidden flex flex-col items-center space-y-6'>
//                   <li><a class='text-blue-700 font-medium hover:text-green-950' href='#'>Services</a></li>
//                   <li><a class='text-blue-700 font-medium hover:text-green-950' href='#'>Pricing</a></li>
//                   <li><a class='text-blue-700 font-medium hover:text-green-950' href='#'>About</a></li>
//                   <li><a class='text-blue-700 font-medium hover:text-green-950' href='#'>Contact</a></li>
//                 </ul>
//               <button class='hidden md:block bg-green-500 px-6 py-2 rounded-full text-white hover:bg-blue-300 font-medium'>SignUp</button>
//               <button class='md:hidden mobile-icon'><img class='h-6 w-10 mr-3' src={menuBarPhoto} alt="menupic" /></button>
//           </nav>
//         </div>
//   )
// }

// export default Nav

import React, { useState } from 'react'
import ProfilePhoto from './assets/profile.png'
import menuBarPhoto from './assets/menu.svg'
import MenuLink from './MenuLink'

const Nav = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className='container mx-auto bg-green-200 px-1 py-2 relative'>
      <nav className='flex justify-between items-center'>

        {/* Profile */}
        <div className='h-14 w-16'>
          <a href='#'>
            <img className='rounded-full h-14' src={ProfilePhoto} alt="pic" />
          </a>
        </div>

        {/* Desktop Menu */}
        <div className='hidden md:flex items-center space-x-6'>
          <MenuLink />
          <button className='bg-green-500 px-6 py-2 rounded-full text-white hover:bg-blue-300 font-medium'>
            SignUp
          </button>
        </div>

        {/* Mobile Menu Icon (always top-right) */}
        <button
          className='md:hidden absolute right-2 top-3'
          onClick={() => setOpen(!open)}
        >
          <img className='h-6 w-10' src={menuBarPhoto} alt="menupic" />
        </button>

      </nav>

      {/* Mobile Dropdown Menu */}
      <div
        className={`
          md:hidden overflow-hidden transition-all duration-500
          ${open ? "max-h-80 opacity-100 mt-4 pb-6" : "max-h-0 opacity-0"}
        `}
      >
        <ul className='flex flex-col items-center space-y-6 mt-4'>
          
          {/* Menu links from MenuLink.jsx */}
          <MenuLink />

          {/* SignUp Button spacing fix */}
          <li className='pt-2'>
            <button className='bg-green-500 px-6 py-2 rounded-full text-white hover:bg-blue-300 font-medium'>
              SignUp
            </button>
          </li>

        </ul>
      </div>

    </div>
  );
};

export default Nav;
