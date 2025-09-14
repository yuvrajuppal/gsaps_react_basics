import React from 'react'
import GapsT0 from '../gapsT0.jsx'
import GsapFrom from '../GsapFrom.jsx'
import GsapFromTo from '../gapsFromTo.jsx'
import GsapFTimeline from '../gapsTimeline.jsx'
import Gsap_stager from '../gsap_stager.jsx'
import ScrollerTrigger from '../ScrollerTrigger.jsx'
import Gsaptext from '../gsaptext.jsx'
function BasicsGaps() {
  return (
     <div className='p-30 flex flex-col gap-10 '>
     <GapsT0/>
     <GsapFrom/>
     <GsapFromTo/>
      <ScrollerTrigger/>
     <GsapFTimeline/>
      <Gsaptext/>
     <Gsap_stager/>
     
  </div>
  )
}

export default BasicsGaps
