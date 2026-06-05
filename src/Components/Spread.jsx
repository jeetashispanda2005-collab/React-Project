import React from 'react'
import { motion } from 'framer-motion';
import {Power4} from "gsap/all"
function Spread() {
  
  return (
    <div className='w-full bg-white mt-20'>
      <div className='max-w-screen=2xl mx-auto h-150 px-5 sm:px-10 '>
        <div className='flex items-center justify-center gap-3 font-semibold'>
          <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4" data-v-669b4a84=""><path d="M7.41908 4.56679L6.13722 0L4.85418 4.92566L0 6L4.85418 7.25435L6.13722 12L7.3276 7.25435L12 6L7.41908 4.56679Z" fill="currentColor" data-v-669b4a84=""></path></svg>
          <h1>In the media</h1>
        </div>
        <div className='mt-10 text-center'>
          <h1 className='text-6xl sm:text-9xl tracking-tighter overflow-hidden'>
            <motion.span 
            initial ={{rotate:90,y:"40%",opacity:0}}
           whileInView ={{rotate:0,y:"0", opacity:1}}
            transition={{ease:Power4.easeInOut,duration:1}}
            className='inline-block origin-left'>
            Spread
            </motion.span>
          </h1>
          <h1 className='text-6xl sm:text-9xl tracking-tighter overflow-hidden'>
             <motion.span 
            initial ={{rotate:90,y:"40%",opacity:0}}
           whileInView ={{rotate:0,y:"0", opacity:1}}
            transition={{ease:Power4.easeInOut,duration:1}}
            className='inline-block origin-left'>
            the news
            </motion.span>
            </h1>
          <p className='w-60 sm:w-1/3 mt-10 sm:mt-10 mx-auto sm:text-xl font-semibold'>Find out more about our work on these leading design and technology platforms.</p>
          <a className='border-b-[1px] border-zinc-900 mt-5 inline-block' href="">Brouse all news</a>
        </div>
      </div>
    </div>
  )
}

export default Spread
