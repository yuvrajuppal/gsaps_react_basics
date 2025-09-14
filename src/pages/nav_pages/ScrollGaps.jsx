import {ScrollTrigger} from 'gsap/all'
import gsap from 'gsap'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger)


function ScrollGaps() {
  const scrollRef = useRef();

  useGSAP(()=>{

  },[])

  return (
    <div className=''>
      
    </div>
  )
}

export default ScrollGaps
