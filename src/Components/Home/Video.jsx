import React from 'react'

const Video = () => {
  return (
    <div>
      <div className='h-full w-full'>
         <video className='h-full w-full object-cover' autoPlay loop muted src='../../../public/frantVideo.mp4'></video>
      </div>
      {/* <div className='h-screen w-screen relative'>
          
      </div> */}
    </div>
  )
}


export default Video