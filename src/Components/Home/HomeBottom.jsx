import React from 'react'
import { Link } from 'react-router-dom'


const HomeBottom = () => {
  return (
    <div className='flex justify-center text-center gap-[25px] overflow-hidden'>
        <Link className='uppercase hover:border-[#D3FD50] hover:text-[#D3FD50] text-8xl leading-[6vw] text-white border-4 rounded-full py-[0.2px] px-9 font-bold' to={'/Project'}>Projects</Link>
        <Link className='uppercase hover:border-[#D3FD50] hover:text-[#D3FD50] text-8xl leading-[6vw] text-white border-4 rounded-full py-[0.2px] px-9 font-bold' to={'/Agence'}>Agence</Link>
    </div>
  )
}

export default HomeBottom