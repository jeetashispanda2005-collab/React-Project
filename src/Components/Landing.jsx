import React from 'react'
import { MdOpacity } from 'react-icons/md'
import { motion } from 'framer-motion';
import {Power4} from "gsap/all"
function Landing() {
  return (
    <div className='relative w-full h-[150vh] sm:h-[250vh]'>
      <div className='picture w-full h-full overflow-hidden'>
        <img data-scroll data-scroll-speed="-1" className='w-full h-full object-cover' src="https://a.storyblok.com/f/133769/1920x2716/5c24d6b467/exo-ape-hero-1.jpg/m/2400x3395/filters:quality(90)" alt="" />
      </div>
      <div className='w-full absolute top-0'>
      <div className='text max-w-screen mx-auto px-5 sm:px-10 text-white'>
        <div className='para mt-72 sm:mt-[30rem]'>
          {["Global digital design studio partnering","with brands and business that create","expectional experience ehere people","live,work and unwind"].map((item,index)=>{
           return (<p className='text-md sm:text-2xl overflow-hidden'>
          <motion.span
            initial ={{rotate:90,y:"100%",opacity:0}}
            animate ={{rotate:0,y:"0", opacity:1}}
            transition={{ease:Power4.easeInOut,duration:1,delay: index*.1}}
            className="inline-block origin-left"
          >
           {item}
          </motion.span>
          </p>
           );
          })}
        </div>
        <div className='heading mt-5 sm:mt-10'>
          {["Design","Digital","Experience"].map((item,index)=>{
           return( <h1 className='text-6xl sm:text-[11rem] tracking-tighter font-light leading-none py-6 overflow-hidden'>
             <motion.span
            initial ={{rotate:90,y:"100%",opacity:0}}
            animate ={{rotate:0,y:"0", opacity:1}}
            transition={{ease:Power4.easeInOut,duration:1,delay:1+index*.15}}
            className="inline-block origin-left">{item}</motion.span>
            </h1>)
          })}
        </div>
        <div className='para2 mt-20 sm:w-1/3'>
            <p className='sm:text-xl'>
                We help experience-driven companies thrive by making their audience feel the refined intricacies of their brand and product in the digital space. Unforgettable journeys start with a click.
            </p>
            <a className=' sm:text-xl border-b-[1px] border-zinc-100 pb-1 inline-block mt-9' href="#">The Studio</a>
        </div>
      </div>
      </div>
    </div>
  )
}
export default Landing
