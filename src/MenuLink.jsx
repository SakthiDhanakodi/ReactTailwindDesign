// import React from 'react'

// const MenuLink = () => {
//   return (
//     <div class='md:hidden mobile-menu'>
//       <ul class=' hidden md:flex space-x-6'>
//                   <li><a class='text-blue-700 font-medium hover:text-green-950' href='#'>Services</a></li>
//                   <li><a class='text-blue-700 font-medium hover:text-green-950' href='#'>Pricing</a></li>
//                   <li><a class='text-blue-700 font-medium hover:text-green-950' href='#'>About</a></li>
//                   <li><a class='text-blue-700 font-medium hover:text-green-950' href='#'>Contact</a></li>
//                   <li><button class=' bg-green-500 px-6 py-2 rounded-full text-white hover:bg-blue-300 font-medium'>SignUp</button></li>                             
//         </ul>
//     </div>
//   )
// }

// export default MenuLink

import React from 'react'

const MenuLink = () => {
  return (
    <ul class='md:flex space-x-6 '>
      <li class='mb-4'><a class='text-blue-700 font-medium hover:text-green-950' href='#'>Services</a></li>
      <li class='mb-4'><a class='text-blue-700 font-medium hover:text-green-950' href='#'>Pricing</a></li>
      <li class='mb-4'><a class='text-blue-700 font-medium hover:text-green-950' href='#'>About</a></li>
      <li class='mb-4'><a class='text-blue-700 font-medium hover:text-green-950' href='#'>Contact</a></li>
    </ul>
  )
}

export default MenuLink
