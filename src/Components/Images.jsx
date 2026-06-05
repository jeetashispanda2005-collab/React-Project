import React, { use, useEffect, useRef } from 'react'
import gsap,{Power4,ScrollTrigger} from "gsap/all"
function Images() {
  const parent = useRef(null);
  const first = useRef(null);
  const third = useRef(null);
  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger);
    var p1 = gsap.timeline({
      scrollTrigger:{
        trigger:parent.current,
        start:'0 90%',
        scrub:1
      }
    })
    p1
    .to(first.current,{
      x:"40%",
      ease : Power4
    })
  })
  return (
    <div ref={parent} className='w-full h-[70vh] sm:h-[160vh] bg-white flex justify-center items-center'>
        <div className=' relative  w-[40%] h-2/4 sm:w-[20%] sm:h-[60%] '>
        <div ref={first} className='absolute w-20 sm:w-[15rem] h-[7rem] -right-1/3 sm:-right-1/2 top-6 sm:w-40 sm:h-[19rem] '>
        <img className='w-full h-full object-cover' src="https://a.storyblok.com/f/133769/348x494/21becfd449/home-news-3.jpg/m/1200x1703/filters:quality(90)" alt="" />
        </div>
        <div className='absolute w-[8rem] aspect-video -left-1/2 -top-1/6 sm:w-[21rem] sm:-left-2/3 '>
        <video muted loop autoPlay src="https://a.storyblok.com/f/133769/x/9c433c7aac/home-news-diesel-be-a-follower.mp4"></video>
        </div>
        <div ref={third} className='absolute  w-[9rem] aspect-video -left-[70%] -bottom-10 sm:w-[21rem]'>
            <img className='w-full h-full object-cover' src="https://a.storyblok.com/f/133769/758x508/8a1ff60d00/home-news-4.jpg/m/1200x804/filters:quality(90)" alt="" />
        </div>
        <div className='absolute w-[8rem] sm:w-[17rem] aspect-video h-[7rem] -right-[70%] sm:-right-[80%] -bottom-[32%] sm:-bottom-[9%]'>
            <video muted loop autoPlay src="https://a.storyblok.com/f/133769/x/88b4bf7989/news-rino-pelle.mp4"></video>
        </div>
        <img className='w-full h-full object-cover' src="https://a.storyblok.com/f/133769/748x1278/5784aa7150/home-news-1.jpg/m/1200x2050/filters:quality(90)" alt="" />
        </div>
    </div>
  )
}
export default Images
