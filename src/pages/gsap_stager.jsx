import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React from 'react'

function Gsap_stager() {
    useGSAP(()=>{
        gsap.from('#GapsStagger',{
            y:300,
            stagger:{
                amount:1.5,
                from:'center',
               
              
            },
            ease:'bounce.out',
            duration:1
        })
    },[])
    return (
        <div className='gap-10 flex flex-col'>
            <h1 className='text-white font-bold text-2xl'>Gaps Stagger</h1>
            <div className='flex flex-row gap-5'>
                <div id='GapsStagger' className='w-[50px] h-[100px] bg-red-400'></div>
                <div id='GapsStagger' className='w-[50px] h-[100px] bg-red-400'></div>
                <div id='GapsStagger' className='w-[50px] h-[100px] bg-red-400'></div>
                <div id='GapsStagger' className='w-[50px] h-[100px] bg-red-400'></div>
                <div id='GapsStagger' className='w-[50px] h-[100px] bg-red-400'></div>
                <div id='GapsStagger' className='w-[50px] h-[100px] bg-red-400'></div>
                <div id='GapsStagger' className='w-[50px] h-[100px] bg-red-400'></div>
            </div>
        </div>
    )
}

export default Gsap_stager
