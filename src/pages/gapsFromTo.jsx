import React from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'


function GsapFromTo() {
    useGSAP(() => {
        gsap.fromTo('#Gsap_fromTo',
            {
                x: 0,
                background: 'yellow',
                rotation: 0,
                borderRadius: '0%',
                // borderRadius: '0%'  
                width:'10px'
            },
            {
                x: 400,
                
                yoyo: true,
                duration: 2,
                repeat: -1,
                background: 'green',
                borderRadius: '50%',  
                width:'200px'
            }
        )



    }, [])




    return (
        <div className='gap-10 flex flex-col'>
            <h1 className='text-white font-bold text-2xl'>Gapsfrom To</h1>
            <div id="Gsap_fromTo" className='w-[100px] h-[100px] bg-green-500'>

            </div>
        </div>
    )
}

export default GsapFromTo
