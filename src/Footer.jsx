import React from 'react'
import facebookicon from'./assets/facebook.svg'
import twittericon from'./assets/twitter.svg'
import instaicon from './assets/instagram.svg'
const Footer = () => {
  return (
    <footer class='bg-gray-200 mt-12 '>
      <div class='container mx-auto py-10 sm:gap-5 flex flex-col md:flex-row md:pt-32'>
        <div class='w-1/4'>
            <p class='font-medium text-2xl'>DS</p>
        </div>
        <div class='w-1/2 flex flex-col md:flex-row'>
            <div class='pr-24'>
                <h2 class='text-2xl font-bold'>Links</h2>
                <ul class='space-y-2 mt-4'>
                    <li><a href='#'>Products</a></li>
                    <li><a href='#'>About</a></li>
                </ul>
            </div>
            <div class='pr-24'>
                <h2 class='text-2xl font-bold'>Links</h2>
                <ul class='space-y-2 mt-4'>
                    <li><a href='#'>Products</a></li>
                    <li><a href='#'>About</a></li>
                </ul>
            </div>
            <div class='pr-24'>
                <h2 class='text-2xl font-bold'>Links</h2>
                <ul class='space-y-2 mt-4'>
                    <li><a href='#'>Products</a></li>
                    <li><a href='#'>About</a></li>
                </ul>
            </div>
        </div>
        <div class='w-1/4 flex justify-end gap-4'>
            <button>
                <img class='h-10 w-10' src={facebookicon} alt="" />
            </button>
            <button>
                <img class='h-10 w-10' src={twittericon} alt="" />
            </button>
            <button>
                <img class='h-10 w-10' src={instaicon} alt="" />
            </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
