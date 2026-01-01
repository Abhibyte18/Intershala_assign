import React from 'react'
import logo from '../../assets/logo.svg'
import g from '../../assets/g.jpg'
import { BellDot,House,Sword,EllipsisVertical } from 'lucide-react'

const Nav = () => {
  return (
 <div className=' w-full bg-[#F0F0F0]  rount'>
     <div className="flex items-center justify-between px-14 py-5">
      <div> 
        <img src={logo} alt="logo" className="w-10 h-10" />
      </div>
       <div className=' flex  gap-5'>
       <div className=' bg-[#0029FF] w-8 h-8 rounded-full flex items-center justify-center'>
         <House className=' text-white' />
       </div>
       <div className=' bg-[#0029FF] w-8 h-8 rounded-full flex items-center justify-center'>
         <Sword className=' text-white' />
       </div>
       <div className=' bg-[#0029FF] w-8 h-8 rounded-full flex items-center justify-center'>
         <BellDot className=' text-white' />
       </div>
       <div className='  w-8 h-8 rounded-full flex items-center justify-center'>
         {/* <BellDot className=' text-white' /> */}
         {/* <FontAwesomeIcon icon={faScrewdriverWrench} /> */}
         <img src={g} alt="" className='w-8 h-8 rounded-full' />
       </div>
       <div className=' flex justify-center items-center'>
        <EllipsisVertical className=' w-8 h-5 text-[#0029FF]' />
       </div>
       </div>
    </div>
 </div>
  )
}

export default Nav