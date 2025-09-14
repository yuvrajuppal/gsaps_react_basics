import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React from 'react'

function GapsT0() {
    useGSAP(()=>{
        gsap.to('#amber-box',{
            x:450,
            repeat:-1,
            yoyo:true,
            rotate:360,
            duration:2,
            ease:'bounce.out'
        })
    },[])
  return (
    <div className='gap-10 flex flex-col'>
        <h1 className='text-white font-bold text-2xl'>GapsTo</h1>
        <div id="amber-box" className='w-[100px] h-[100px] bg-amber-500'>
      
    </div>
    </div>
  )
}

export default GapsT0
