"use client"
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import SearchBtn from "../intractive/SearchBtn";


const NavbarNew = () => {
    const [visible,setVisible] = React.useState(false);
  return (
    <div className='flex justify-between bg-transparent backdrop-blur-2xl  mt-2 px-6 py-3  items-center w-[85vw] mx-auto'>
        {/* <img src="" alt="" /> */}
        {/* <p>MODOKARE</p> */}
        <div>
            <Link href="/">
                          <div className="flex items-center gap-x-1">
                            <Image
                              src={"/modokarelogo.png"}
                              alt="logo"
                              width={40}
                              height={40}
                              className="rounded-full"
                              priority={true}
                            />
                            <h1 className="font-medium text-xl">MODOKARE</h1>
                          </div>
            </Link>
        </div>
        <div className='md:flex font-medium hidden xl:gap-18 lg:gap-12 md:gap-6 text-[#7e61ae] gap-2' >
            <div>HOME</div>
            <div>ABOUT US</div>
            <div>OUR STORY</div>
            <div>VALUES</div>
            <div>SHOP</div>
        </div>
        <div className='sm:flex text-[#7e61ae] hidden gap-4'>
            <div>
              <SearchBtn/>
            </div>
            <div>SIGN UP</div>
        </div>
        <div className="md:hidden block" onClick={() => setVisible(true)}>
            {/* <img src="/menu-icon.svg" alt="menu" className="w-6 cursor-pointer" /> */}
            menu
        </div>
        <div className={`absolute z-50 top-0 h-full left-0 overflow-hidden bg-[#8f72be] text-white transition-all ${visible ? 'w-full' : 'w-0'}`}>
          <div onClick={()=>setVisible(false)} className=' flex flex-col text-white'>
            <div  className='flex items-center gap-4 p-3 cursor-pointer'>
              {/* <img  src={assets.dropdown_icon} className='h-4 rotate-180' alt="" /> */}
              <div>cross</div>
              <p className='text-xl'>
                Back
              </p>
            </div>
            {/* <NavLink className={`py-6 pl-6 border`} to='/'>HOME</NavLink> */}
            <Link className={`py-6 pl-6 border-t`} href='/collection'>SHOP</Link>
            <Link className={`py-6 pl-6 border-t`} href='/cart'>CART</Link>
            <Link className={`py-6 pl-6 border-t`} href='/orders'>ORDERS</Link>
            <Link className={`py-6 pl-6 border-t`} href='/about'>ABOUT</Link>
            <Link className={`py-6 pl-6 border-t `} href='/contact'>CONTACT</Link>
          </div>
          
      </div>
    </div>
  )
}

export default NavbarNew