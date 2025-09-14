import React from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'


function GsapFTimeline() {
    const tl = gsap.timeline({

        repeat: -1,

    })
    useGSAP(() => {

        tl.to('#Gsap_timeline', {
            x: 600,
            rotate: 360,
            duration: 1

        })

        tl.to('#Gsap_timeline', {
            x: 300,
            duration: 1
        })

        tl.to('#Gsap_timeline', {
            borderRadius:'100%',
            y: 100,
            duration: 1,

        })
        tl.to('#Gsap_timeline', {
             borderRadius:'0%',
            y: 0,
            duration: 1,

        })

        tl.to('#Gsap_timeline', {
            x: 0,
            y: 0,
            duration: 1
        })



    }, [])




    return (
        <div className='gap-10 flex flex-col'>
            <h1 className='text-white font-bold text-2xl'>Gaps timeline</h1>
            <div onClick={()=>{
                if(tl.paused()){
                    tl.play();
                }else{
                    tl.pause();
                }
            }} className='p-5 bg-amber-200 text-black font-semibold cursor-pointer w-[150px] text-center'>Play/Pause</div>
            <div id="Gsap_timeline" className='w-[100px] h-[100px] bg-green-500'>

            </div>
        </div>
    )
}

export default GsapFTimeline
