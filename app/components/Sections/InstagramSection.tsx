import React from 'react'
import InstagramCard from '../InstaFrame'

export default function InstagramSection() {
  return (
      <div className="text-center bg-[#fff] border-y-2 border-[#000] py-15">
          <h3 className='text-md font-bold text-black'>ON THE FEED:</h3>
        <h2 className=' text-red-600 font-bold my-5'>MUCHO PIZZA LOVE</h2>
        <h4 className='text-md  text-black'>Spotted: Real Gueys Doing It Right</h4>
     <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12 px-6 max-w-6xl mx-auto">
        <InstagramCard/>
        <InstagramCard/>
        <InstagramCard/>
        </div>
    </div>
  )
}
