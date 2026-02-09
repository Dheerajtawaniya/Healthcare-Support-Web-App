import React from 'react'
import heroImg from '../../assets/hero-img.png'
import { Link } from 'react-router-dom'

function Home() {
  return (
   <section className='flex justify-between mx-25 my-15 items-center  md:flex-row'>
   

<div className='max-w-xl'>
                      
                   <h1 className='text-8xl font-semibold pb-8 '>Healthcare Support When You Need It</h1>          
                             
                         <p className=' text-lg text-gray-700 mb-8'> Connecting patients with NGOs and volunteers quickly</p>


<Link to='PatientSupportForm'> <button className="flex items-center gap-2 h-12 px-6  rounded-full bg-blue-600 text-white mt-10 hover:bg-yellow-300 hover:text-black transition-all">

      Get Help Button
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
      </svg>
    </button>
    </Link>

</div>

   {/* right image section */}

<img
 src={heroImg}
 alt="Hero Image" 
 className='w-130 h-125 md:w-[600px]'/>

    </section>
  )
}

export default Home