import React from 'react'

function Last() {
  return (
    <div className='w-full h-150 bg-black'> 
      <div className=' flex'>
        <div className='p-10 mt-8'>
            <h1 className='text-7xl text-yellow-100'>Our</h1>
            <h1 className='text-7xl text-yellow-100'>Story</h1>
        </div>
        <div>
           <video src="/video/video-6.mp4"></video>
        </div>
      </div>
      <div className=' w-2/3 ml-11 text-yellow-100 font-semibold text-md'>
        <p>The story behind Exo Ape is one of exploration, creativity and curiosity.</p>
      </div>
      <div className='border-b-[1px] border-white-900 text-white mt-9 ml-10
      text-yellow-100 inline-block'>
        <h1>Our Story</h1>
      </div>
      <div className='border-b-[1px] border-yellow-100 mt-10 ml-9 mr-13'>
      </div>
      <div className='text-yellow-100 ml-9 mt-6 flex gap-19'>
        <ul className=''>
            <li className='p-1'>work</li>
            <li className='p-1'>Studio</li>
            <li className='p-1'>News</li>
            <li className='p-1'>Contact</li>
        </ul>
        <ul className='ml-5'>
            <li className='p-1'>Behance</li>
            <li className='p-1'>Dribbble</li>
            <li className='p-1'>Linkedin</li>
            <li className='p-1'>Instagram</li>
        </ul>
      </div>
    </div>
  )
}

export default Last
