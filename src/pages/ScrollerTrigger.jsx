import { useGSAP } from '@gsap/react';
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import { useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

function ScrollerTrigger() {

  const scrollRef = useRef();

  useGSAP(() => {
    const boxes = gsap.utils.toArray(scrollRef.current.children);
    boxes.forEach((box) => {
      gsap.to(box, {
        x: '100vw',
        rotation: 360,
        borderRadius: '100%',
        scale: 1.5,
        scrollTrigger: {
          trigger: box,
          start: 'bottom bottom',
          end: 'top 1%',

          scrub: true
        },
        ease:'power1.inOut'
      })
    })
  }, [])

  return (
    <div className='flex flex-col gap-10' >
      <h1 className='text-white text-2xl font-bold'>Scroll trider</h1>
      <div className='flex flex-col gap-5' ref={scrollRef}>
        <div id='scroll-orange' className='h-[100px] w-[100px] bg-amber-400'></div>
        <div id='scroll-red' className='h-[100px] w-[100px] bg-red-400'></div>
      </div>
    </div>
  )
}

export default ScrollerTrigger
