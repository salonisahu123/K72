import { useGSAP } from '@gsap/react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import React, { useRef } from 'react'

const Agence = () => {
  gsap.registerPlugin(ScrollTrigger)
  const imageDivRef = useRef(null);
  const imageRef = useRef(null)

  const imageArray = [
    'https://images.unsplash.com/photo-1754307943303-2fa2a935255e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fG9mZmljZSUyMGJveSUyMGdpcmx8ZW58MHx8MHx8fDA%3D',
    'https://images.unsplash.com/photo-1736939666660-d4c776e0532c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1736939666660-d4c776e0532c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://media.istockphoto.com/id/1223588371/photo/asian-businessman-sitting-and-posing-in-office.jpg?s=1024x1024&w=is&k=20&c=Rcqkmnu9_t4C2M1qrgRZ6sCDaqcp6qtuHMJ5NVWyMeU=',
    'https://media.istockphoto.com/id/1273408149/photo/a-japanese-male-real-estate-salesman-showing-a-house.jpg?s=612x612&w=0&k=20&c=-1GYuz8CnGaVdHkO_0erp1k-u6ii5X4Q-Uax2oSWS7E=',
    'https://images.unsplash.com/photo-1597157056184-3150ba2a5223?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDZ8fHxlbnwwfHx8fHw%3D',
    'https://images.unsplash.com/photo-1681070869764-2014d63b0865?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1681070869764-2014d63b0865?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1681070869764-2014d63b0865?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://plus.unsplash.com/premium_photo-1661634968494-1db5fe25f64b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDMwfHx8ZW58MHx8fHx8',
    'https://images.unsplash.com/photo-1723612102452-e8419d280ea9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDM3fHx8ZW58MHx8fHx8',
    'https://media.istockphoto.com/id/1446186612/photo/portrait-of-business-man-by-the-window.jpg?s=612x612&w=0&k=20&c=2k222zxWkzbmOcGJfUyo6xBjrroINls1zeYf72J80Ww=',
    'https://media.istockphoto.com/id/1446186612/photo/portrait-of-business-man-by-the-window.jpg?s=612x612&w=0&k=20&c=2k222zxWkzbmOcGJfUyo6xBjrroINls1zeYf72J80Ww=',
    'https://plus.unsplash.com/premium_photo-1682437801906-883693871eec?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIyfHx8ZW58MHx8fHx8',
    'https://images.unsplash.com/photo-1650784854430-3ab0c30afdf3?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  ]


  useGSAP(function(){
    gsap.to(imageDivRef.current,{
     scrollTrigger:{
      trigger: imageDivRef.current,
        // markers: true,
        start: 'top 20%',
        end: 'top -120%',
        pin: true,

        onUpdate:(elem)=>{
            // console.log(elem.progress * imageArray.length);
           let imageIndex;
           if (elem.progress < 1) {
            imageIndex = Math.floor(elem.progress * imageArray.length);
           }else{
            imageIndex = imageArray.length - 1
           }
            imageRef.current.src = imageArray[imageIndex]
        }
     }   
    })
  })

  return (
    <div>
      <div className='section-1 h-fit bg-amber-600'>
      <div ref={imageDivRef} className='absolute h-80 w-62 rounded-3xl overflow-hidden  left-[31vw] top-38'>
        <img ref={imageRef} className='object-cover h-full w-full ' src="https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg" alt="" />
      </div>
    <div className='relative font-[font2] py-1'>
    <div className='mt-[48vh]'>
      <h1 className='text-[18vw] pt-10 text-center leading-[17vw] uppercase '>Soixan7e <br />Douze</h1>
    </div> 
    <div className='pl-[65%] mb-15'>
      <p className='text-4xl indent-[25%]'>Notre curiosité <br/>nourrit notre créativité. On<br /> reste humbles et on dit non<br /> aux gros egos, même le vôtre.<br /> Une marque est vivante. Elle a<br /> des valeurs, une personnalité,<br /> une histoire. Si on oublie ça,<br /> on peut faire de bons chiffres<br /> à court terme, mais on la tue à<br /> long terme. C’est pour ça<br /> qu’on s’engage à donner de la<br /> perspective, pour bâtir des<br /> marques influentes.</p>
    </div>
    </div>
    </div>
    <div className="section-2 h-[100vh] bg-amber-400">
      
    </div>
    </div>
  )
}

export default Agence