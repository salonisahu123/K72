import React from 'react'
import Video from '../Components/Home/Video';
import HomeHeroText from '../Components/Home/HomeHeroText';
import HomeBottom from '../Components/Home/HomeBottom';
import Peragraph from './Peragraph';


const Home = (props) => {
  
  return (
    <div>
      <div className='h-screen w-screen fixed overflow-hidden'>
      <Video/>
      </div>
      <div className='h-screen w-screen relative flex flex-col justify-between'>
        <HomeHeroText/>
        <Peragraph />
        <HomeBottom/>
      
      </div>
      </div>
  )
}

export default Home