import { motion } from 'framer-motion'
import React, { useState } from 'react'

function Work() {
 const[elems,setElems] = useState([
    {heading:"Ottografie",subheading:"Seamless Photographic Journey ",video:"https://player.vimeo.com/progressive_redirect/playback/1047169994/rendition/720p/file.mp4?loc=external&log_user=0&signature=780c70237c241a1fe7a4b3837cad974ed7fb98f38cd2e6f912752ff9e44107ee"},
    {heading:"Amaterasu",subheading:"Frontier Health Innovation",video:"https://player.vimeo.com/progressive_redirect/playback/1020697798/rendition/720p/file.mp4?loc=external&log_user=0&signature=cd45f23683db91c40f08a3f4a31ba153f1e93eac3d4f98cb3ca4b651b8830d04"},
    {heading:"Columbia Pictures",subheading:" Celebrating a Century of Cinema ",video:"https://player.vimeo.com/progressive_redirect/playback/927016456/rendition/720p/file.mp4?loc=external&log_user=0&signature=270ce5ba6bf44a717c74cf85de5f3de1d33a36ba5205b660e5e23b873199d71a"},
    {heading:"Cambium ",subheading:"Pioneering Sustainable Solutions",video:"https://player.vimeo.com/progressive_redirect/playback/1001982172/rendition/720p/file.mp4?loc=external&log_user=0&signature=b92eb1ab8119f2ffaaa03f075ef271714f5ee63065ee8d29f4e188ce30202de0"}
  ])
  return (
    <div className='w-full relative'>
        <div className='max-w-screen-2xl mx-auto px-6 py-20 sm:px-10'>
            <div className='featured flex gap-3'>  
                <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4" data-v-669b4a84=""><path d="M7.41908 4.56679L6.13722 0L4.85418 4.92566L0 6L4.85418 7.25435L6.13722 12L7.3276 7.25435L12 6L7.41908 4.56679Z" fill="currentColor" data-v-669b4a84=""></path></svg>
            <h3>featured project</h3>
            </div>
            <h1 className='text-6xl mt-5 sm:text-[13rem] sm:leading-none sm:bold ml-5'>Work</h1>
            <p className='mt-3 text-md font-semibold'> Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum, aperiam ipsam? Ab perferendis itaque quis.</p>
            <div className='elems mt-10 sm:flex sm:flex-wrap sm:gap-2'>
               {elems.map((item,index) => {
                return <div key={index} className='elem w-full mt-10 sm:w-[48%] overflow-hidden'>
                    <div data-scroll data-scroll-speed="-.2" className='video w-full h-[104vh]'>
                    <video  className="w-full h-full object-cover " autoPlay muted loop src={item.video}></video>
                    </div>
                    <div className='mt-4'>
                        <h3 className='font-semibold'>{item.heading}</h3>
                        <h3 className='opacity-40'>{item.subheading}</h3>
                    </div>  
               </div>
               })}
            </div>
        </div>
    </div>
  )
}
export default Work
