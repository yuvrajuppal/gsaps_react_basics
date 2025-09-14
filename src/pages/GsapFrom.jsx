import React from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'


function GsapFrom() {
    useGSAP(() => {
        gsap.from('#Gsap_from', {
            x: 450,
            repeat: -1,
            yoyo: true,
            rotate: 360,
            duration: 2,
            ease: 'bounce.out'
        })
    }, [])
    return (
        <div className='gap-10 flex flex-col'>
            <h1 className='text-white font-bold text-2xl'>Gapsfrom</h1>
            <div id="Gsap_from" className='w-[100px] h-[100px] bg-green-500'>

            </div>
        </div>
    )
}

export default GsapFrom
