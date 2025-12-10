import React from 'react'
import WebPhoto from './assets/Web_dev.png'
import MobilePhoto from './assets/Mobile.png'
import DesignePhoto from './assets/designe.png'
const Details = () => {
  return (
    <div class='container mx-auto flex flex-col md:flex-row mt-12'>
       <div class='md:w-1/3  text-center flex flex-col items-center'>
            <h1 class='text-2xl'>Web Development</h1>
            <img  class='h-40 w-40' src={WebPhoto} alt="" />
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore quam, sit corporis iure ipsum ullam accusantium quae perferendis voluptatibus facere officia vel cupiditate quia explicabo, dolore dicta totam doloremque reiciendis!</p>
        </div>
       <div class='md:w-1/3 text-center flex flex-col items-center'>
            <h1 class='text-2xl'>Mobile Development</h1>
            <img class='h-40 w-40' src={MobilePhoto} alt="" />
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore quam, sit corporis iure ipsum ullam accusantium quae perferendis voluptatibus facere officia vel cupiditate quia explicabo, dolore dicta totam doloremque reiciendis!</p>
        </div>
       <div class='md:w-1/3 text-center flex flex-col items-center'>
            <h1 class='text-2xl'>Design Create</h1>
            <img class='h-40 w-40' src={DesignePhoto} alt="" />
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore quam, sit corporis iure ipsum ullam accusantium quae perferendis voluptatibus facere officia vel cupiditate quia explicabo, dolore dicta totam doloremque reiciendis!</p>
        </div>
    </div>
  )
}

export default Details
