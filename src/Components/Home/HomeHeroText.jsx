import React from 'react'
import Video from './Video'


const HomeHeroText = () => {
  return (
    <div className='text-white font-[font1] pt-5 text-center '>
      <div className='text-[9vw] uppercase leading-[8vw] justify-center flex items-center'>L'étincelle</div>
      <div className='text-[9vw] uppercase leading-[8vw] justify-center flex items-center'>
        qui <div className='h-[6vw] w-[13vw] rounded-s-lg  -mt-3 overflow-hidden '><Video/>  </div>génère
        </div>

      <div className='text-[9vw] uppercase leading-[8vw]  justify-center flex items-center'>la créativité</div>
    </div>
  )
}

export default HomeHeroText