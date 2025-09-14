import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React from 'react'

function Gsaptext() {
    useGSAP(() => {
        gsap.from('#gsaptext', {
            ease: 'power1.inOut',
            opacity: 0,
            y: -10
        })
        gsap.from("#patatext",{
            ease: 'power1.inOut',
            opacity: 0,
            y: -10,
        })
    }, [])
    return (
        <div>
            <h1 id="gsaptext" className='text-white font-bold text-2xl '>GsapText</h1>
            <div id="patatext" className='text-white text-md font-medium w-[50vw] '>Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Ex, atque reiciendis distinctio cupiditate inventore omnis! Officia
                voluptates nisi, aperiam maiores, atque numquam magni sint ut voluptas
                nam cupiditate iure. Et!
            </div>
        </div>
    )
}


export default Gsaptext
